# Krypteia interfaces

The ABIs and the contract addresses that [Krypteia](https://krypteia.vercel.app) uses on Robinhood Chain, as plain JSON and as
typed constants for [viem](https://viem.sh).

## Files

| Path | Contents |
| :--- | :--- |
| `abi/ShieldedPool.json` | The ABI of the pool. Source in [krypteia-apps/contracts](https://github.com/krypteia-apps/contracts) |
| `abi/UniswapAdapter.json` | The ABI of the swap adapter |
| `abi/StealthRegistry.json` | The ABI of the name registry |
| `abi/Groth16Verifier.json` | The ABI of the proof verifier |
| `deployments/4663.json` | Robinhood Chain mainnet: RPC, explorer, deploy block, contracts, external contracts and pool assets |
| `src/index.ts` | The same data as typed constants |
| `examples/read-pool.ts` | Reads the pool with viem |

## Addresses

Robinhood Chain mainnet, chain ID `4663`.

| Contract | Address |
| :--- | :--- |
| `ShieldedPool` | [`0x0D8309714E714CdEe4219aeDe1293F5108Ae406A`](https://robinhoodchain.blockscout.com/address/0x0D8309714E714CdEe4219aeDe1293F5108Ae406A) |
| `Groth16Verifier` | [`0x0d08FE76e404C8b2F505d75b0cFAB2eb1964067F`](https://robinhoodchain.blockscout.com/address/0x0d08FE76e404C8b2F505d75b0cFAB2eb1964067F) |
| `UniswapAdapter` | [`0x35A4D9B00BE28152B9EF43EAd962DfDCD222d6C9`](https://robinhoodchain.blockscout.com/address/0x35A4D9B00BE28152B9EF43EAd962DfDCD222d6C9) |
| `StealthRegistry` | [`0x152D29bFE68832C12004E722Ad155198CB69E0c1`](https://robinhoodchain.blockscout.com/address/0x152D29bFE68832C12004E722Ad155198CB69E0c1) |
| Uniswap v4 `PoolManager` | [`0x8366a39CC670B4001A1121B8F6A443A643e40951`](https://robinhoodchain.blockscout.com/address/0x8366a39CC670B4001A1121B8F6A443A643e40951) |
| Uniswap v4 `V4Quoter` | [`0x8Dc178eFB8111BB0973Dd9d722ebeFF267c98F94`](https://robinhoodchain.blockscout.com/address/0x8Dc178eFB8111BB0973Dd9d722ebeFF267c98F94) |
| ERC-6538 registry | [`0x6538E6bf4B0eBd30A8Ea093027Ac2422ce5d6538`](https://robinhoodchain.blockscout.com/address/0x6538E6bf4B0eBd30A8Ea093027Ac2422ce5d6538) |
| ERC-5564 announcer | [`0x55649E01B5Df198D18D95b5cc5051630cfD45564`](https://robinhoodchain.blockscout.com/address/0x55649E01B5Df198D18D95b5cc5051630cfD45564) |
| WETH | [`0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73`](https://robinhoodchain.blockscout.com/address/0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73) |

The file also lists the three Poseidon libraries and the ten assets the pool holds: ETH, USDG, cbBTC and eight Stock Tokens
(NVDA, TSLA, META, AMD, COIN, PLTR, MSTR, CRCL). The issuers of USDG, cbBTC and the Stock Tokens can freeze balances.

## Use

```bash
npm ci
npm run typecheck
npm test
npm run example
```

```ts
import { deployments, shieldedPoolAbi } from "./src/index.ts";

const { shieldedPool } = deployments[4663].contracts;
```

`ETH` is the asset address of native ETH (the zero address), `PROTOCOL_FEE_BPS` the pool fee (50, which is 0.50%) and
`ADMIN_DELAY_SECONDS` the wait before an admin change applies.

## Related

[contracts](https://github.com/krypteia-apps/contracts) · [api](https://github.com/krypteia-apps/api) · [docs](https://github.com/krypteia-apps/docs) · [verify](https://github.com/krypteia-apps/verify)

## License

MIT
