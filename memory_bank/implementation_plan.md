# Implementation Plan (step-by-step with validations)

## Prep (must do before coding)
1. Read `memory_bank/architecture.md` and `memory_bank/ethereum_programming_requirements.md` end-to-end; acknowledge understanding in your notes.  
   - Test: Confirm to yourself that you can state the repo layout and key Ethereum goals without reopening the files.

## Environment and toolchain
2. Ensure Node version >= 20.9 (prefer Node 22 via nvm).  
   - Test: Run `node -v` and check it reports >= 20.9.
3. Install pnpm if absent.  
   - Test: Run `pnpm -v` and ensure it returns a version number.
4. Install Foundry (`foundryup`) if `forge --version` fails.  
   - Test: Run `forge --version` and verify it prints the installed version.

## Contracts (shared via foundry/src and app/contracts symlink)
5. Review `foundry/src/SampleToken.sol` for structure and comments; ensure any new functions you add include concise English intent comments.  
   - Test: Lint mentally that every function has a brief intent comment and no monolithic files are created.
6. Add/modify contracts in `foundry/src` only (Hardhat uses the symlink). Keep files small and modular.  
   - Test: Check file sizes and responsibilities stay narrow; ensure no single file balloons with unrelated logic.
7. Update Forge remappings if new libs are added (`foundry/remappings.txt`).  
   - Test: Run `cd foundry && forge build` to verify imports resolve.

## Foundry tests
8. Write/extend Forge tests under `foundry/test`, covering new behaviors with clear test names.  
   - Test: Run `cd foundry && forge test`; all suites must pass.

## Hardhat (compilation, scripts, tests)
9. If new contracts are added, ensure Hardhat sees them through `app/contracts` symlink and adjust `hardhat.config.ts` only if necessary (no code here in the plan).  
   - Test: Run `cd app && TS_NODE_PROJECT=tsconfig.hardhat.json pnpm hardhat compile`; expect success.
10. Add or update Hardhat scripts in `app/scripts` for deployments/maintenance, with inline comments per function.  
    - Test: Dry-run via `pnpm hardhat run <script> --network hardhat` (or localhost) and check for successful execution and expected console output.
11. Add or update Hardhat tests in `app/test` for new contract features.  
    - Test: Run `cd app && TS_NODE_PROJECT=tsconfig.hardhat.json pnpm hardhat test`; all tests must pass.

## Frontend (Next.js + wagmi/RainbowKit)
12. When exposing new contract reads/writes, update React components in `app/src/app` to stay modular (split hooks/components instead of single large files).  
    - Test: Run `cd app && pnpm lint` to ensure TypeScript/ESLint pass; start dev server `pnpm dev` and manually verify UI renders without errors.
13. Ensure every new function (utilities, hooks, components) carries a short English intent comment.  
    - Test: Spot-check new files to confirm comments exist and are concise.
14. Keep environment variables documented: append to `app/.env.example` if new vars are required.  
    - Test: After updates, run `pnpm dev` with `.env.local` to confirm the app boots without missing-env errors.

## Docs and governance
15. After any major feature/milestone, update `memory_bank/architecture.md` to describe new/changed files and their roles.  
    - Test: Open the file and verify the new entries accurately reflect current structure.
16. If behavior or workflows change, append notes to `AGENT.MD` to keep contributor rules current.  
    - Test: Confirm the new rule appears in `AGENT.MD` and is unambiguous.

## Regression checks
17. Run full test suite before handoff: `forge test` and `pnpm hardhat test`; if frontend touched, also `pnpm lint` and a manual smoke check in dev server.  
    - Test: All commands exit 0; manually click key UI actions without errors.

## Handoff
18. Summarize changes, tests run, and any remaining warnings (e.g., React 19 peer warnings) in your final message.  
    - Test: Ensure the summary references the tests actually executed and flags any unresolved warnings.

## Demos covering ethereum_programming_requirements

Demos in sections A–N are expected to be built and committed incrementally as part of this repo.

### A. Smart contract fundamentals (Solidity + Hardhat/Foundry)
1. Create a simple stateful contract (counter or vault) in `foundry/src` demonstrating storage, events, custom errors, and access control (owner).  
   - Test: `forge test` with cases for increment/decrement boundaries and event emission; `pnpm hardhat test` mirroring core behaviors.
2. Add Hardhat script to deploy and exercise basic functions (read/write).  
   - Test: `pnpm hardhat run scripts/demo_fundamentals.ts --network hardhat` and check console outputs match expected state transitions.

### B. Token standards (ERC20 + permit)
3. Extend `SampleToken` or add `DemoERC20Permit` with allowance/transferFrom/permit flows.  
   - Test: Forge fuzz test for transfer invariants; Hardhat test for permit signature usage and allowance changes.
4. Add Hardhat script to mint and transfer using permit (off-chain signed).  
   - Test: Script run shows successful permit + transfer; balances reflect expected values.

### C. NFT basics (ERC721 metadata)
5. Add `DemoERC721` with baseURI and tokenURI override, mint restricted to owner.  
   - Test: Forge tests for mint, tokenURI formatting, and approval flows; Hardhat tests for safeTransferFrom revert on non-owner mint.
6. Add script to upload sample metadata JSON to IPFS (mock step: just log expected URL) and set baseURI.  
   - Test: Script output shows constructed tokenURI; on-chain call returns same URL.

### D. DeFi primitive (constant-product AMM skeleton)
7. Implement minimal x*y=k AMM with addLiquidity, removeLiquidity, swap, and fee. Keep math in separate library file to avoid monolith.  
   - Test: Forge invariants: product increases with fee; swaps maintain reserves >0; Hardhat tests for price impact and fee accounting.
8. Add Hardhat script to seed liquidity and perform a swap.  
   - Test: Post-swap reserves and LP balances logged; assertions inside script ensure k increases.

### E. Account abstraction (EIP-4337 flow)
9. Integrate a minimal userOp flow using an existing EntryPoint on testnet or local bundler (simulate via SDK). Provide config file for RPC/bundler.  
   - Test: Run script `pnpm hardhat run scripts/demo_aa.ts --network <target>`; expect userOp receipt and incremented nonce.

### F. Transactions & gas (EIP-1559, nonce, simulation)
10. Add script to estimate gas with EIP-1559 fields, send tx, and simulate revert using `callStatic`/`eth_call`.  
    - Test: Script prints maxFeePerGas/maxPriorityFeePerGas, confirms receipt status=1; negative-path simulation shows revert reason without sending.

### G. Events & indexing
11. Ensure contracts emit structured events; add a small log-consuming script that paginates past events and decodes topics.  
    - Test: Script returns the correct count and decoded fields for a known block range.

### H. Security patterns
12. Demonstrate CEI pattern and reentrancy guard in a withdraw function; include a malicious mock contract in tests.  
    - Test: Forge test shows reentrancy attempt reverts; slither (if available) run is clean for reentrancy findings.

### I. Testing & CI depth
13. Add invariant test (Foundry) for AMM reserves never negative; add gas snapshot for critical functions.  
    - Test: `forge test --ffi` (if snapshot used) passes; gas report generated.
14. Add coverage run via Hardhat plugin (if available) or forge coverage.  
    - Test: Coverage command runs without missing files; highlight coverage % in notes.

### J. Deployment & verification
15. Add Hardhat verify step (Etherscan API key env) in a deploy script.  
    - Test: Dry-run with `--network sepolia` and mocked key; command should attempt verification without error (or expected 401 if key missing—document outcome).

### K. Cross-chain / L2 differences
16. Add config entries for at least one L2 (e.g., Optimism) in Hardhat and note fee differences in README snippet.  
    - Test: `pnpm hardhat compile --network optimism` works (no deployment required) proving config correctness.

### L. Oracles
17. Add a consumer contract that reads a Chainlink price feed interface (mocked in tests).  
    - Test: Forge test with a mock aggregator returns expected price; Hardhat test ensures decimals normalization.

### M. MEV awareness
18. Add a script demonstrating private tx submission placeholder (log instructions for Flashbots/Alchemy private tx) and compare simulated vs public mempool gas.  
    - Test: Script runs and outputs both simulated results and the placeholder submission flow; ensure no secrets committed.

### N. Data access & analytics
19. Add a small viem script to fetch historical events and export to JSON/CSV locally (no commit).  
    - Test: Script writes file locally and prints count; verify file exists and row count > 0.
