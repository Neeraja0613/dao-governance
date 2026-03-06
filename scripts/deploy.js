const { ethers } = require("hardhat");

async function main() {

    const [deployer] = await ethers.getSigners();
    console.log("Deploying with account:", deployer.address);

    // ---------- Deploy Token ----------
    const Token = await ethers.getContractFactory("GOVToken");
    const token = await Token.deploy(ethers.parseEther("1000000"));
    await token.waitForDeployment();

    console.log("GOVToken:", await token.getAddress());


    // ---------- Deploy Timelock ----------
    const minDelay = 60;

    const proposers = [];
    const executors = [];

    const Timelock = await ethers.getContractFactory("DAOTimelock");

    const timelock = await Timelock.deploy(
        minDelay,
        proposers,
        executors,
        deployer.address
    );

    await timelock.waitForDeployment();

    console.log("Timelock:", await timelock.getAddress());


    // ---------- Deploy Governor ----------
    const Governor = await ethers.getContractFactory("DAOGovernor");

    const governor = await Governor.deploy(
        await token.getAddress(),
        await timelock.getAddress()
    );

    await governor.waitForDeployment();

    console.log("Governor:", await governor.getAddress());


    // ---------- Setup Roles ----------
    const PROPOSER_ROLE = await timelock.PROPOSER_ROLE();
    const EXECUTOR_ROLE = await timelock.EXECUTOR_ROLE();
    const ADMIN_ROLE = await timelock.TIMELOCK_ADMIN_ROLE();

    await timelock.grantRole(PROPOSER_ROLE, await governor.getAddress());
    console.log("Governor granted PROPOSER_ROLE");

    await timelock.grantRole(EXECUTOR_ROLE, ethers.ZeroAddress);
    console.log("Executor role open to everyone");

    await timelock.revokeRole(ADMIN_ROLE, deployer.address);
    console.log("Deployer admin role revoked");

}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});