import { expect } from "chai";
import { ethers } from "hardhat";

describe("SampleToken", () => {
  it("mints initial supply to deployer", async () => {
    const [deployer] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("SampleToken");
    const token = await Token.deploy(ethers.parseEther("1000000"));

    expect(await token.totalSupply()).to.equal(ethers.parseEther("1000000"));
    expect(await token.balanceOf(deployer.address)).to.equal(
      ethers.parseEther("1000000"),
    );
  });

  it("transfers balances", async () => {
    const [deployer, alice, bob] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("SampleToken");
    const token = await Token.deploy(ethers.parseEther("1000000"));

    await token.transfer(alice.address, ethers.parseEther("100"));
    await token.connect(alice).transfer(bob.address, ethers.parseEther("40"));

    expect(await token.balanceOf(alice.address)).to.equal(ethers.parseEther("60"));
    expect(await token.balanceOf(bob.address)).to.equal(ethers.parseEther("40"));
    expect(await token.balanceOf(deployer.address)).to.equal(
      ethers.parseEther("999900"),
    );
  });
});
