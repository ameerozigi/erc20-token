const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken", function () {
  let myToken, owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    myToken = await MyToken.deploy(1000);
    await myToken.deployed();
  });

  it("Should assign initial supply to owner", async function () {
    const ownerBalance = await myToken.balanceOf(owner.address);
    expect(await myToken.totalSupply()).to.equal(ownerBalance);
  });

  it("Should transfer tokens between accounts", async function () {
    await myToken.transfer(addr1.address, 50);
    expect(await myToken.balanceOf(addr1.address)).to.equal(50);
  });

  it("Only owner can mint", async function () {
    await myToken.mint(owner.address, 100);
    expect(await myToken.totalSupply()).to.equal(1100n * 10n ** 18n);

    await expect(
      myToken.connect(addr1).mint(addr1.address, 100)
    ).to.be.revertedWith("Ownable: caller is not the owner");
  });
});
