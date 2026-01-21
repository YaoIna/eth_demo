# Ethereum Programming Learning Requirements

## Goals
- Build typical Ethereum applications to master end-to-end smart contract authoring, testing, deployment, and operations.
- Understand on-chain data models, transaction fees, and security boundaries; read/write mainnet/testnet data and handle common failure modes.
- Integrate frontends with wallets and ship usable dApps.
- Become familiar with core infrastructure (tooling, nodes, indexing, monitoring) and evaluate trade-offs across choices.

## Core applications and required skills
- Smart contract fundamentals: Solidity syntax, memory/storage layout, events, function visibility, error handling; Hardhat/Foundry for development, debugging, scripted deployments.
- Token standards: ERC-20, ERC-777, ERC-721, ERC-1155 interfaces, approvals, and transfer flows; extensions like Permit (EIP-2612) and meta-transactions.
- NFT applications: metadata hosting (IPFS/Arweave/centralized), royalty options, composability (wrapping, rentals, SBT).
- DeFi primitives: AMMs (constant product/curve stables), lending (collateral, interest models, liquidations), stablecoins (over-collateralized/algorithmic), liquidity mining and reward distribution.
- dApp frontend integration: EIP-1193 provider support, connection management, chain switching; ethers.js/viem/wagmi usage; transaction prompts, progress, and receipt handling.
- Wallets and account abstraction: EOA vs contract accounts; EIP-4337 flow (EntryPoint, Bundler, Paymaster); gas sponsorship and limit strategies.
- Transactions and gas: EIP-1559 fee model, nonce management, chain ID, replay protection; multisig/social recovery; transaction simulation and revert handling.
- Events and indexing: log design and topics planning; The Graph/Subsquid/self-hosted indexing; pagination and data consistency handling.
- Security and compliance: common vulnerabilities (reentrancy, integer/precision issues, access control, price manipulation, flash loan attacks), safe patterns (checks-effects-interactions, pull payments), permissioning; static analysis (Slither), symbolic/fuzz testing (Foundry fuzz), optional formal verification; dependency upgrades and audit workflow.
- Testing and CI: unit/integration/fork tests, mainnet fork regressions, invariant tests; coverage and gas reports; local and CI parallel strategies.
- Deployment and operations: multi-network configs (mainnet/testnet/L2); Etherscan/Blockscout verification; upgrade patterns (proxy, UUPS, or immutable trade-offs); multisig execution and change announcements.
- Cross-chain and L2: differences across OP/zk rollups, L1-L2 messaging and bridges; state consistency and challenge periods; fee estimation and retries.
- Oracles and data sources: Chainlink/custom oracles, anti-tamper design; heartbeats, decentralized thresholds, failover.
- MEV and routing: mempool basics, private RPC/Flashbots, bundle submissions, sandwich/front-run protection; intro to arbitrage/liquidation bots.
- Data access and analytics: full vs archive nodes, RPC selection; block/state queries, event pagination; analytics frameworks (Dune, Flipside, self-hosted).

## Infrastructure and environment
- Local setup: Node.js, pnpm/npm, optional Docker, Foundry or Hardhat, OpenZeppelin contracts.
- Networks and nodes: Infura/Alchemy/self-hosted; testnets (Sepolia, Goerli, etc.); private/local chains (Anvil/Hardhat Network) for fast iteration.
- Observability: block explorers, logs and metrics (Prometheus/Grafana optional), alerting; scripts for contract event/state health checks.

## Suggested milestone exercises
- Fundamentals: build an upgradeable ERC-20 with allowances/snapshots/Permit, complete unit and fork tests.
- NFT: build configurable-metadata ERC-721/1155, integrate frontend display and minting flow.
- DeFi: build a collateralized lending market or AMM with oracle support, test economic safety (price manipulation, liquidation paths).
- Account abstraction: build an EIP-4337 wallet (with Paymaster), submit bundled transactions on a testnet.
- Operations: perform multi-network deployment, contract verification, upgrade flow, and multisig execution playbook.

## Deliverables and acceptance
- Codebase: clean separation of contracts/scripts/frontend with README covering build/test/deploy steps.
- Test reports: coverage, gas reports, key invariants, and security checks.
- Ops docs: deployment addresses, configs, upgrade/rollback runbooks, emergency procedures.
- Security record: results from analysis/audit tools, known risks, and mitigations.
