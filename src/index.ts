import type { Address } from "viem";
import poolAbi from "../abi/ShieldedPool.json";
import adapterAbi from "../abi/UniswapAdapter.json";
import registryAbi from "../abi/StealthRegistry.json";
import verifierAbi from "../abi/Groth16Verifier.json";
import mainnet from "../deployments/4663.json";

export type Asset = { symbol: string; name: string; address: Address; decimals: number; kind: "crypto" | "stock" };

export type Deployment = {
  chainId: number;
  name: string;
  rpc: string;
  explorer: string;
  deployBlock: number;
  contracts: Record<"shieldedPool" | "groth16Verifier" | "uniswapAdapter" | "stealthRegistry" | "poseidonT2" | "poseidonT3" | "poseidonT4", Address>;
  external: Record<"poolManager" | "quoter" | "erc6538Registry" | "erc5564Announcer" | "weth", Address>;
  assets: Asset[];
};

/** ABIs of the Krypteia contracts. Source in krypteia-apps/contracts. */
export const shieldedPoolAbi = poolAbi;
export const uniswapAdapterAbi = adapterAbi;
export const stealthRegistryAbi = registryAbi;
export const groth16VerifierAbi = verifierAbi;

/** Robinhood Chain mainnet: the Krypteia contracts, the contracts they call and the assets the pool holds. */
export const robinhoodMainnet = mainnet as Deployment;

export const deployments: Record<4663, Deployment> = { 4663: robinhoodMainnet };

/** The pool holds native ETH with this asset address. */
export const ETH = "0x0000000000000000000000000000000000000000" as const;

/** Protocol fee of the pool in basis points: 0.50% of the amount spent. */
export const PROTOCOL_FEE_BPS = 50n;

/** Changes to the swap adapter, fee collector and ASP operator wait this many seconds. */
export const ADMIN_DELAY_SECONDS = 2 * 24 * 60 * 60;

/** The pool's Merkle tree has this many levels and keeps this many recent roots. */
export const TREE_LEVELS = 20;
export const ROOT_HISTORY = 64;
/** The pool accepts this many of the latest association-set roots. */
export const ASP_ROOT_HISTORY = 32;
