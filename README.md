# Food Traceability using Blockchain - Fullstack Scaffold

This is a scaffolded full-stack project with:
- Frontend: React (Vite) with a professional dynamic theme (Tailwind via CDN)
- Backend: Node.js + Express + Socket.IO for real-time updates
- Smart Contract: Solidity (FoodTrace.sol) example for registering batches
- IPFS + Web3 integration stubs included as examples

## Structure
- backend/       -> Express API, WebSocket integration
- frontend/      -> React app (Vite) with simple QR simulation and real-time updates
- contracts/     -> Solidity smart contract example
- README.md

## Quickstart (local development)
### Backend
```
cd backend
npm install
npm run start
```
Backend runs on http://localhost:4000

### Frontend
```
cd frontend
npm install
npm run dev
```
Frontend runs on http://localhost:5173 (Vite default)

Note: Smart contract compilation/deployment is not included in this scaffold. Use Hardhat/Truffle to compile & deploy contracts. The backend contains a `web3.js` stub for integrating with Ethereum/Polygon.

