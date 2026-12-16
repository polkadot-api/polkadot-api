import { expect, test } from "vitest"

import {
  AccountId,
  fromBufferToBase58,
  getSs58AddressInfo,
  SS58String,
} from "@/."
import { toHex } from "@polkadot-api/utils"

test.each([
  [
    0,
    "Polkadot",
    "15oF4uVJwmo4TdGW7VfQxNLavjCXviqxT9S1MgbjMNHr6Sp5" as SS58String,
    "0xd43593c715fdd31c61141abd04a99fd6822c8558854ccde39a5684e7a56da27d",
  ],
  [
    42,
    "Substrate",
    "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY" as SS58String,
    "0xd43593c715fdd31c61141abd04a99fd6822c8558854ccde39a5684e7a56da27d",
  ],
])(
  "AccounId(%i) should decode/encode Alice ss58 %s address",
  (prefix, _chain, ss58Address, hexPublicKey) => {
    const codec = AccountId(prefix)
    const publicKey = codec.enc(ss58Address)
    expect(toHex(publicKey)).toBe(hexPublicKey)
    expect(codec.dec(publicKey)).toBe(ss58Address)
  },
)

test.each([64, 2032, 16383])(
  "getSs58AddressInfo should return the two byte ss58 prefix %i",
  (prefix) => {
    const address = AccountId(prefix).dec(new Uint8Array(32))
    expect(getSs58AddressInfo(address)).toMatchObject({ ss58Format: prefix })
  },
)

test("AccountId should decode/encode 33 byte payload", () => {
  const codec = AccountId(42, 33)
  const ss58Address =
    "KVqMLDzVyHChtJ8imRTkP22Tuz8Yd7X9MABUhz1rHNpHny12V" as SS58String
  const publicKey = codec.enc(ss58Address)
  expect(publicKey).toHaveLength(33)
  expect(publicKey).toEqual(new Uint8Array(33))
  expect(codec.dec(new Uint8Array(33))).toBe(ss58Address)
})

test("AccountId encode should throw with an invalid payload length", () => {
  const codec = AccountId(42)
  const ss58Address =
    "KVqMLDzVyHChtJ8imRTkP22Tuz8Yd7X9MABUhz1rHNpHny12V" as SS58String
  expect(() => codec.enc(ss58Address)).toThrowError()
})

test("AccountId encode should throw with an invalid checksum", () => {
  const codec = AccountId(42, 33)
  // ss58 with invalid checksum
  const ss58Address =
    "KVqMLDzVyHChtJ8imRTkP22Tuz8Yd7X9MABUhz1rHNpHnxw8j" as SS58String
  expect(() => codec.enc(ss58Address)).toThrowError("Invalid checksum")
})

test("AccountId encode shouldn't throw with an invalid ss58 prefix", () => {
  const codec = AccountId(1)
  // ss58 with invalid ss58 prefix
  const ss58Address =
    "5HTFSjkXgjYXHL4zHqfRA4HH8LbserTLRWfcm3xe43ksQDe4" as SS58String
  expect(() => codec.enc(ss58Address)).not.toThrowError("Invalid SS58 prefix")
})

test("fromBufferToBase58 should encode public keys that share a buffer", () => {
  const toSs58 = fromBufferToBase58(42)
  const keys = new Uint8Array(64).fill(1, 32)
  expect(toSs58(keys.subarray(0, 32))).not.toBe(toSs58(keys.subarray(32)))
})
