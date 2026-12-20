// Read the shielded pool: npx tsx examples/read-pool.ts
import { createPublicClient, http } from "viem";
import { deployments, ETH, shieldedPoolAbi } from "../src/index.ts";

const d = deployments[4663];
const client = createPublicClient({ transport: http(d.rpc) });
const pool = { address: d.contracts.shieldedPool, abi: shieldedPoolAbi } as const;

const [leaves, aspRoot, adapter, ethBalance] = await Promise.all([
  client.readContract({ ...pool, functionName: "nextIndex" }),
  client.readContract({ ...pool, functionName: "latestAspRoot" }),
  client.readContract({ ...pool, functionName: "swapAdapter" }),
  client.getBalance({ address: d.contracts.shieldedPool }),
]);
const listed = await Promise.all(
  d.assets.map(async (a) => ({ symbol: a.symbol, listed: await client.readContract({ ...pool, functionName: "supportedAsset", args: [a.address] }) })),
);
console.log({
  network: d.name,
  notes: leaves,
  latestAspRoot: (aspRoot as bigint).toString(),
  swapAdapter: adapter,
  ethHeldWei: ethBalance.toString(),
  ethListed: await client.readContract({ ...pool, functionName: "supportedAsset", args: [ETH] }),
  assets: listed,
});
