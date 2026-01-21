# AGENT guidance for this repo

- Node: use Node >= 20.9 (Next 16 and Hardhat expect it). With nvm: `nvm install 22 && nvm use 22`.
- Layout: `foundry/` holds contracts (`foundry/src`) and forge tests; `app/` holds Next.js + Hardhat. `app/contracts` is a symlink to `foundry/src` so both stacks share sources.
- Contracts: example `SampleToken.sol` (ERC20 + permit) compiled by both toolchains; Hardhat emits typings to `app/typechain-types`.
- Env: copy `app/.env.example` to `app/.env.local`; set `NEXT_PUBLIC_WC_PROJECT_ID` and `NEXT_PUBLIC_TOKEN_ADDRESS` after deploying.
- Commands:
  - Foundry: `cd foundry && forge test`
  - Hardhat: `cd app && TS_NODE_PROJECT=tsconfig.hardhat.json pnpm hardhat compile|test|node`
  - Deploy sample: `pnpm hardhat run scripts/deploy.ts --network localhost`
  - Frontend: `cd app && pnpm dev` (after env + Node upgrade)
- Notes: wagmi/RainbowKit currently warn with React 19 (bundled by Next 16). Using React 18 suppresses warnings until upstream adds React 19 support.
- Code style: avoid single huge monolithic files—prefer modular, well-scoped files and components.
- Documentation: every function should include necessary concise English comments describing intent and key behavior.
- Mandatory reads before coding: read `memory_bank/architecture.md` and `memory_bank/ethereum_programming_requirements.md` in full before writing any code.
- Milestones: after completing any major feature/milestone, update `memory_bank/architecture.md` to reflect file purposes and changes.
