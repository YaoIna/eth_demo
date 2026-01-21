"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import styles from "./page.module.css";
import { useAccount, useChainId, useReadContract } from "wagmi";
import { formatEther } from "viem";

const tokenAddress = process.env.NEXT_PUBLIC_TOKEN_ADDRESS as `0x${string}` | undefined;

const tokenAbi = [
  { name: "totalSupply", type: "function", stateMutability: "view", inputs: [], outputs: [{ name: "", type: "uint256" }] },
  { name: "balanceOf", type: "function", stateMutability: "view", inputs: [{ name: "account", type: "address" }], outputs: [{ name: "", type: "uint256" }] },
] as const;

export default function Home() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();

  const { data: supply } = useReadContract({
    address: tokenAddress,
    abi: tokenAbi,
    functionName: "totalSupply",
    query: { enabled: Boolean(tokenAddress), staleTime: 10_000 },
  });

  const { data: myBalance } = useReadContract({
    address: tokenAddress,
    abi: tokenAbi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(tokenAddress && address), staleTime: 10_000 },
  });

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>ETH demo stack</p>
          <h1>Connect &amp; read on-chain state</h1>
          <p className={styles.subhead}>
            Foundry for contracts, Hardhat for scripts/tests, Next + RainbowKit for the dapp shell.
            Set <code>NEXT_PUBLIC_TOKEN_ADDRESS</code> after deploying <code>SampleToken</code>.
          </p>
        </div>
        <ConnectButton />
      </header>

      <section className={styles.cardRow}>
        <div className={styles.card}>
          <p className={styles.label}>Network</p>
          <p className={styles.value}>{isConnected ? `Chain ID ${chainId}` : "Not connected"}</p>
          <p className={styles.hint}>Default chains: mainnet, sepolia, localhost (anvil/hardhat).</p>
        </div>

        <div className={styles.card}>
          <p className={styles.label}>Token address</p>
          <p className={styles.value}>{tokenAddress ?? "unset"}</p>
          <p className={styles.hint}>Export NEXT_PUBLIC_TOKEN_ADDRESS in .env.local.</p>
        </div>
      </section>

      <section className={styles.cardRow}>
        <div className={styles.card}>
          <p className={styles.label}>Total supply</p>
          <p className={styles.bigValue}>
            {supply ? `${formatEther(supply)} SAMP` : "—"}
          </p>
        </div>

        <div className={styles.card}>
          <p className={styles.label}>Your balance</p>
          <p className={styles.bigValue}>
            {myBalance ? `${formatEther(myBalance)} SAMP` : isConnected ? "0" : "Connect a wallet"}
          </p>
        </div>
      </section>

      <section className={styles.howto}>
        <h3>How to run locally</h3>
        <ol>
          <li>Start a node: <code>pnpm hardhat:node</code> (from <code>app/</code>).</li>
          <li>
            Deploy the token (example): <code>pnpm hardhat run scripts/deploy.ts --network localhost</code>.
          </li>
          <li>Copy the deployed address into <code>app/.env.local</code> as <code>NEXT_PUBLIC_TOKEN_ADDRESS</code>.</li>
          <li>Run the dapp: <code>pnpm dev</code> and connect via RainbowKit.</li>
        </ol>
      </section>
    </div>
  );
}
