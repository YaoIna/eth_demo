# Repository architecture

- `AGENT.MD`: Working rules for contributors (toolchain versions, style, documentation, modularity).
- `memory_bank/ethereum_programming_requirements.md`: Domain learning and capability requirements (must be read before coding).
- `memory_bank/implementation_plan.md` / `memory_bank/progress.md`: Planning and progress tracking (leave intact until updated).
- `foundry/`: Foundry workspace.
  - `foundry/src/SampleToken.sol`: Shared ERC20 + permit demo contract.
  - `foundry/test/SampleToken.t.sol`: Forge tests for SampleToken.
  - `foundry/foundry.toml`: Foundry config (paths, solc version, optimizer).
  - `foundry/remappings.txt`: Library remappings (forge-std, OpenZeppelin).
- `app/`: Next.js + Hardhat workspace.
  - `app/hardhat.config.ts`: Hardhat config (solc 0.8.20, shared sources via `app/contracts` symlink).
  - `app/tsconfig.hardhat.json`: TS config for Hardhat.
  - `app/scripts/deploy.ts`: SampleToken deployment script.
  - `app/test/SampleToken.ts`: Hardhat tests for SampleToken.
  - `app/src/app/providers.tsx`: RainbowKit/wagmi providers.
  - `app/src/app/page.tsx` & `page.module.css`: Landing page showing wallet connect and token reads.
  - `app/.env.example`: Env template for WalletConnect + token address.
  - `app/contracts`: Symlink to `foundry/src` (shared contracts for Hardhat).
- Root docs: `ethereum_programming_requirements.md`, `tech_stack.md`.
