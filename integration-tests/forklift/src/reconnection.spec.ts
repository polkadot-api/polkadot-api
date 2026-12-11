import { createClient } from "polkadot-api"
import { describe, expect, it } from "vitest"
import { getForkliftWsProvider } from "./lib/forklift"
import { wait } from "./lib/utils"

const METHOD = "chainSpec_v1_chainName"

describe("reconnection", () => {
  it("resolves a request that was in flight when the connection dropped", async () => {
    // A socket that loses the connection the first time that it's asked to
    // send `METHOD`: the request never reaches the node.
    let nDrops = 0
    let dropNext = false
    class FlakyWebSocket extends WebSocket {
      override send(data: Parameters<WebSocket["send"]>[0]) {
        if (dropNext && typeof data === "string" && data.includes(METHOD)) {
          dropNext = false
          nDrops++
          this.close()
        } else super.send(data)
      }
    }

    const client = createClient(
      getForkliftWsProvider("reconnection_in_flight", {
        websocketClass: FlakyWebSocket,
      }),
    )

    // Ensure that the connection is fully up and running
    const expected = await client._request<string, []>(METHOD, [])

    dropNext = true
    const result = await Promise.race([
      client._request<string, []>(METHOD, []),
      wait(10_000).then(() => null),
    ])

    expect(nDrops).toBe(1)
    // The request must be transparently re-sent through the new connection,
    // and its response must find its way back to the consumer.
    expect(result).toEqual(expected)

    // and the client keeps on working
    expect((await client.getFinalizedBlock()).number).toBeGreaterThan(0)

    client.destroy()
  })
})
