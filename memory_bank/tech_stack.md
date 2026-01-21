# Ethereum Tech Stack (based on requirements)

## Core smart contract stack
- Language: Solidity (latest stable), optional Yul snippets for gas-sensitive parts.
- Frameworks: Foundry (forge/cast) for speed and fuzzing; Hardhat for rich plugin ecosystem and verification scripts.
- Libraries: OpenZeppelin Contracts (ERCs, access control, proxies), Solmate/PRBMath for gas-efficient primitives.
- Standards focus: ERC-20/777/721/1155, EIP-2612 Permit, EIP-4337 account abstraction components.

## Testing and quality
- Foundry: unit/integration/invariant/fork tests, fuzzing, gas snapshots.
- Hardhat/ethers.js: fixture-based tests where plugin coverage is useful.
- Static analysis: Slither; formatting/linting: prettier-plugin-solidity or solhint (lightweight).
- Optional: Echidna or Foundry invariant tests for economic safety; coverage via solidity-coverage or forge coverage.

## Tooling and scripting
- Scripting: Foundry scripts or Hardhat tasks for deployment and maintenance.
- Debugging: forge trace/anvil debug tools; Hardhat console for quick inspection.
- Node.js (LTS) with pnpm/npm; TypeScript for scripts where typing helps.

## Frontend and wallet integration
- Libraries: viem or ethers.js (v6) + wagmi for React; Next.js/Vite + TypeScript for app scaffold.
- Wallets: EIP-1193 providers (MetaMask, WalletConnect), Safe for multisig flows.
- UI concerns: transaction lifecycle UX, chain switching, fee estimation, receipt polling or subscriptions.

## Account abstraction
- EIP-4337 components: EntryPoint, Bundler provider, Paymaster integration.
- Client libs: stackup/biconomy SDKs or raw bundler RPC with viem/ethers; simulation before submit.

## Data, events, and indexing
- RPC: Alchemy/Infura for hosted; Anvil/Hardhat Network for local; optional Erigon/Nethermind if self-hosting.
- Indexing: The Graph or Subsquid for production-grade queries; lightweight: custom log crawlers with viem/ethers.
- Storage for metadata: IPFS (web3.storage/pinata), Arweave; fallback centralized for dev.

## Security and monitoring
- Patterns: checks-effects-interactions, pull payments, role-based access with timelocks/multisig.
- Tooling: Slither, Foundry fuzz/invariant tests, optional formal tools (Certora/Scribble).
- Runtime monitoring: Blockscout/Etherscan alerts; Prometheus/Grafana if running own nodes; log-based health checks on events/states.
- Key management: hardware wallets, Safe multisig for admin/upgrade ops; secrets via env files + vault if available.

## Deployment and ops
- Networks: Sepolia/Goerli for test, mainnet/L2 (Optimism, Arbitrum, zkSync, Base) for prod.
- Verification: Etherscan/Blockscout API integrations (foundry-etherscan, hardhat-etherscan).
- Upgradeability: proxy/UUPS via OpenZeppelin Upgrades; immutability where trust-minimization is required.
- Automation: CI with GitHub Actions (lint/test/forge fmt+test, hardhat test, coverage, gas reports) and deploy pipelines gated by multisig approval.
