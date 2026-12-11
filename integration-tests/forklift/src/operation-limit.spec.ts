import { dotAh } from "@polkadot-api/descriptors"
import { isRequest, JsonRpcMessage } from "@polkadot-api/json-rpc-provider"
import { createClient } from "polkadot-api"
import { expect, it } from "vitest"
import { ALICE, getForkliftProvider } from "./lib/forklift"
import {
  Interceptor,
  InterceptorContext,
  providerInterceptor,
} from "./lib/providerInterceptor"
import { wait } from "./lib/utils"

// https://github.com/polkadot-api/polkadot-api/issues/1472
it("retries a refused query when the last running operation completes in the same turn", async () => {
  const [provider, getInterceptor] = providerInterceptor(
    getForkliftProvider("operation_limit"),
    createSameTurnLimitInterceptor,
  )
  const client = createClient(provider)
  const api = client.getTypedApi(dotAh)
  await api.constants.Balances.ExistentialDeposit()

  getInterceptor().pause()
  // Callback path: completes synchronously when its `operationStorageDone` arrives
  const values = api.query.System.Account.getValues([[ALICE]])
  // Promise path: its `limitReached` reaches the recovery queue a microtask later
  const entries = api.query.Session.NextKeys.getEntries()
  await values

  const result = await settle(entries)
  client.destroy()
  expect(result).toBe("resolved")
})

it("retries a query refused while no other operation is running", async () => {
  const [provider, getInterceptor] = providerInterceptor(
    getForkliftProvider("operation_limit_retry"),
    createRefusingInterceptor,
  )
  const client = createClient(provider)
  const api = client.getTypedApi(dotAh)
  await api.constants.Balances.ExistentialDeposit()

  getInterceptor().toRefuse = 1
  const result = await settle(api.query.System.Account.getValue(ALICE))
  client.destroy()
  expect(result).toBe("resolved")
})

const settle = (promise: Promise<unknown>) =>
  Promise.race([
    promise.then(
      () => "resolved",
      () => "rejected",
    ),
    wait(10_000).then(() => "pending"),
  ])

// Refuses the next `toRefuse` storage requests with `limitReached`
const createRefusingInterceptor = () => {
  const controller = { toRefuse: 0, refused: 0 }

  const interceptor: Interceptor = {
    sending(ctx, msg) {
      if (
        msg.method !== "chainHead_v1_storage" ||
        controller.refused === controller.toRefuse
      )
        return ctx.send(msg)

      controller.refused++
      setTimeout(() =>
        ctx.receive({
          jsonrpc: "2.0",
          id: msg.id!,
          result: { result: "limitReached" },
        }),
      )
    },
  }

  return [interceptor, controller] as const
}

// While paused, storage scans get `limitReached` and incoming messages are held.
// Once the refusal and an `operationStorageDone` are both held, they are all
// delivered in the same synchronous turn.
const createSameTurnLimitInterceptor = (ctx: InterceptorContext) => {
  let paused = false
  let refused = false
  let completed = false
  const held: JsonRpcMessage[] = []

  const flushIfReady = () => {
    if (!refused || !completed) return
    paused = false
    setTimeout(() => held.forEach(ctx.receive))
  }

  const interceptor: Interceptor = {
    sending(ctx, msg) {
      if (
        !paused ||
        msg.method !== "chainHead_v1_storage" ||
        msg.params[2][0].type !== "descendantsValues"
      )
        return ctx.send(msg)

      held.push({
        jsonrpc: "2.0",
        id: msg.id!,
        result: { result: "limitReached" },
      })
      refused = true
      flushIfReady()
    },
    receiving(ctx, msg) {
      if (!paused) return ctx.receive(msg)

      held.push(msg)
      completed ||=
        isRequest(msg) && msg.params.result?.event === "operationStorageDone"
      flushIfReady()
    },
  }

  return [interceptor, { pause: () => (paused = true) }] as const
}
