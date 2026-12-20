import assert from "node:assert/strict";
import { test } from "node:test";
import { getAddress } from "viem";
import { ADMIN_DELAY_SECONDS, deployments, groth16VerifierAbi, shieldedPoolAbi, stealthRegistryAbi, uniswapAdapterAbi } from "../src/index.ts";

const d = deployments[4663];
const names = (abi: readonly { type: string; name?: string }[]) => abi.map((x) => x.name ?? x.type);

test("every address is a checksummed address", () => {
  for (const [name, address] of [...Object.entries(d.contracts), ...Object.entries(d.external), ...d.assets.map((a) => [a.symbol, a.address])]) {
    assert.equal(address, getAddress(address), name);
  }
});

test("the deployment is on chain 4663 with a deploy block", () => {
  assert.equal(d.chainId, 4663);
  assert.ok(d.deployBlock > 0);
});

test("no address is listed twice", () => {
  const all = [...Object.values(d.contracts), ...Object.values(d.external), ...d.assets.map((a) => a.address)].map((a) => a.toLowerCase());
  assert.equal(new Set(all).size, all.length);
});

test("the pool holds ten assets, eight of them stocks", () => {
  assert.equal(d.assets.length, 10);
  assert.equal(d.assets.filter((a) => a.kind === "stock").length, 8);
});

test("the pool ABI has the spend, order and exit functions", () => {
  const n = names(shieldedPoolAbi as never);
  for (const f of ["deposit", "transact", "placeOrder", "fillOrder", "cancelOrder", "ragequit", "publishAspRoot", "proposeChange", "executeChange", "nextIndex", "latestAspRoot"]) {
    assert.ok(n.includes(f), f);
  }
});

test("the other ABIs have their main functions", () => {
  assert.ok(names(uniswapAdapterAbi as never).includes("swap"));
  assert.ok(names(uniswapAdapterAbi as never).includes("setV4Route"));
  for (const f of ["commit", "register", "resolve", "sendEth"]) assert.ok(names(stealthRegistryAbi as never).includes(f), f);
  assert.ok(names(groth16VerifierAbi as never).includes("verifyProof"));
});

test("the admin delay is two days", () => {
  assert.equal(ADMIN_DELAY_SECONDS, 172800);
});
