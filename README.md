# DAO Governance System

## Project Overview
This project implements a **Decentralized Autonomous Organization (DAO) Governance System** on an EVM-compatible blockchain using **Solidity, Hardhat, and OpenZeppelin Contracts**.

The system allows governance token holders to create proposals, vote on them using token-weighted voting, and execute approved proposals after a timelock delay.

The architecture ensures **security, transparency, and decentralized decision-making**.

---

## Features
- ERC20 Governance Token with voting power delegation
- Proposal creation with minimum proposal threshold
- Token-weighted voting (For / Against / Abstain)
- Quorum enforcement
- Timelock-based proposal execution
- Secure contract interactions using OpenZeppelin
- Event-driven governance tracking
- Unit testing for core functionality
- Docker environment for reproducible setup

---

## System Architecture
The DAO governance system consists of four main contracts:

### 1. GOVToken
ERC20 governance token with voting capabilities.

Features:
- ERC20 transfers
- Delegated voting power
- Snapshot-based historical voting
- Signature-based delegation

Based on:
- `ERC20Votes`
- `ERC20Permit`

---

### 2. DAOTimelock

Controls delayed execution of proposals.

Responsibilities:
- Enforces execution delay
- Protects treasury operations
- Ensures governance transparency

Based on:
- `TimelockController`

---

### 3. DAOGovernor

Core governance logic.

Responsibilities:
- Proposal creation
- Vote tracking
- Quorum verification
- Queueing proposals
- Executing proposals through the timelock

Based on:
- `Governor`
- `GovernorSettings`
- `GovernorCountingSimple`
- `GovernorVotes`
- `GovernorVotesQuorumFraction`
- `GovernorTimelockControl`

---

### 4. Treasury

Simple contract that holds ETH and can be controlled by the DAO through governance proposals.

Functions:
- Deposit ETH
- Withdraw ETH (only via governance)

---

## Technology Stack
- Solidity
- Hardhat
- OpenZeppelin Contracts
- Node.js
- Docker
- Mocha / Chai (Testing)

---

# Project Structure
```

dao-governance
│
├── contracts
│   ├── GOVToken.sol
│   ├── DAOTimelock.sol
│   ├── DAOGovernor.sol
│   └── Treasury.sol
│
├── scripts
│   └── deploy.js
│
├── test
│   └── daoTest.js
│
├── Dockerfile
├── docker-compose.yml
├── README.md
├── .env.example
└── hardhat.config.js

```

---

# Setup Instructions

## 1. Clone Repository

```

git clone [https://github.com/YOUR_USERNAME/dao-governance.git](https://github.com/YOUR_USERNAME/dao-governance.git)

cd dao-governance

```

---

## 2. Install Dependencies

```

npm install

```

---

## 3. Compile Contracts

```

npx hardhat compile

```

---

## Running Local Blockchain

Start a Hardhat local node:

```

npx hardhat node

```

This will start a local blockchain at:

```

[http://127.0.0.1:8545](http://127.0.0.1:8545)

```

---

# Deploy Contracts

Open a new terminal and run:

```

npx hardhat run scripts/deploy.js --network localhost

```

Deployment output will show:

```

Token deployed at: <address>
Timelock deployed at: <address>
Governor deployed at: <address>

```

---

# Interacting With the DAO

## Step 1: Delegate Voting Power

Token holders must delegate voting power before voting.

Example:

```

token.delegate(userAddress)

```

---

## Step 2: Create Proposal

A proposal includes:
- Target contract address
- ETH value
- Encoded function call
- Proposal description

Example:

```

governor.propose(
targets,
values,
calldatas,
description
)

```

Event emitted:

```

ProposalCreated

```

---

## Step 3: Voting

Token holders vote:

```

governor.castVote(proposalId, voteType)

```

Vote Types:

```

0 = Against
1 = For
2 = Abstain

```

Event emitted:

```

VoteCast

```

---

## Step 4: Queue Proposal

If proposal passes quorum and majority:

```

governor.queue(...)

```

Event emitted:

```

ProposalQueued

```

---

## Step 5: Execute Proposal

After timelock delay:

```

governor.execute(...)

```

Event emitted:

```

ProposalExecuted

```

---

# Testing

Run unit tests:

```

npx hardhat test

```

Tests cover:
- Token deployment
- Delegation logic
- Proposal creation
- Voting
- Quorum checks
- Proposal execution

Coverage target:

```

> = 80% line coverage

```

---

# Security Considerations
The project uses **OpenZeppelin audited contracts** to prevent common vulnerabilities.

Security measures include:
- Timelock-based execution
- Access control using roles
- Snapshot voting to prevent vote manipulation
- Reentrancy-safe contract interactions
- Input validation using `require()`

---

# Docker Setup
This project includes Docker support for consistent development environments.

## Build container

```

docker-compose build

```

## Start local blockchain

```

docker-compose up

```

---

# Environment Variables

Example `.env.example`

```

PRIVATE_KEY=your_private_key
RPC_URL=[https://sepolia.infura.io/v3/YOUR_API_KEY](https://sepolia.infura.io/v3/YOUR_API_KEY)

```

---

# Design Decisions

### OpenZeppelin Governor

Chosen because it provides:

- Secure governance framework
- Modular extensions
- Battle-tested voting logic

---

### Timelock Execution

Prevents malicious instant execution of proposals and allows community review time.

---

### ERC20Votes Token

Allows:

- Historical vote tracking
- Delegated governance
- Snapshot-based voting power

---

# Example Governance Flow

1. User holds GOV tokens  
2. User delegates voting power  
3. User creates proposal  
4. Token holders vote  
5. If quorum reached → proposal succeeds  
6. Proposal queued in timelock  
7. Proposal executed after delay

---

# Future Improvements

- Snapshot off-chain voting integration
- Multi-signature emergency pause
- Governance dashboard UI
- Gas optimization analysis
- On-chain analytics

---

# Author
Neeraja Palla