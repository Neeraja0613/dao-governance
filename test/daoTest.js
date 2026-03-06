const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DAO Governance", function () {

  let token;
  let timelock;
  let governor;
  let owner;

  beforeEach(async function () {

    [owner] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("GOVToken");
    token = await Token.deploy(ethers.parseEther("1000000"));

    const Timelock = await ethers.getContractFactory("DAOTimelock");

    timelock = await Timelock.deploy(
      60,
      [],
      [],
      owner.address
    );

    const Governor = await ethers.getContractFactory("DAOGovernor");

    governor = await Governor.deploy(
      await token.getAddress(),
      await timelock.getAddress()
    );

  });

  it("Token should mint initial supply", async function () {

    const balance = await token.balanceOf(owner.address);

    expect(balance).to.equal(ethers.parseEther("1000000"));

  });

});