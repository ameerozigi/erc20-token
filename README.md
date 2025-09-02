# MyToken ERC-20 Project

This project demonstrates a full-stack ERC-20 token using Solidity, Hardhat, and a React frontend.

## 📂 Structure
- contracts/MyToken.sol → ERC-20 contract
- scripts/deploy.js → Deployment script
- test/MyToken.js → Unit tests
- frontend/src/App.js → React frontend
- frontend/src/MyTokenABI.json → ABI for frontend

## 🚀 Setup
```bash
npm install
npx hardhat test
npx hardhat run scripts/deploy.js --network sepolia
```

Copy deployed address into `frontend/src/App.js`.

```bash
cd frontend
npm install
npm start
```

## ✅ Features
- ERC-20 token with minting
- Owner-controlled mint
- React DApp to check balances
