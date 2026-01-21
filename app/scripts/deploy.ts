import { ethers } from "hardhat";

async function main() {
  const initialSupply = ethers.parseEther("1000000");
  const Token = await ethers.getContractFactory("SampleToken");
  const token = await Token.deploy(initialSupply);
  await token.waitForDeployment();

  console.log("SampleToken deployed to:", await token.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
