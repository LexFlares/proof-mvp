# Proof MVP - Decentralized Credential Verification Platform

**Proof** is a blockchain-powered platform for storing, verifying, and sharing professional credentials. Built on Polygon, secured by IPFS, and owned by you.

## 🚀 Problem

- **280M migrants** globally lose access to credentials due to conflict/displacement
- **$200B+ credential fraud** problem - employers can't verify authenticity
- **No portability** - credentials don't cross borders

## 💡 Solution

- **Unforgeable** - Credentials stored as NFTs on blockchain
- **Portable** - Access from anywhere in the world
- **Instant Verification** - Verify in seconds, not weeks

## 🎯 Features

### ✅ Implemented (MVP)

- **Landing Page** - Problem/solution/how it works
- **Wallet Integration** - MetaMask connect/disconnect
- **Credential Upload** - File validation (PDF/images, max 10MB)
- **IPFS Storage** - Mock IPFS upload (production-ready for Pinata)
- **NFT Minting** - Mock minting (production-ready for real contract)
- **Verification Portal** - Lookup credentials by Token ID
- **Beautiful UI** - Framer Motion animations, responsive design
- **Full Routing** - Landing, Dashboard, Verify pages

### 🔜 Production Roadmap

- Deploy ERC-721 smart contract to Polygon
- Integrate real IPFS via Pinata API
- Connect frontend to deployed contract
- Add "My Credentials" list (display owned NFTs)
- Implement real blockchain queries
- Add wallet signature for authentication
- Deploy to production

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: TailwindCSS + Framer Motion
- **Web3**: Wagmi + Viem + Ethers.js
- **Blockchain**: Polygon Amoy Testnet
- **Storage**: IPFS (via Pinata)
- **Routing**: React Router

## 📦 Installation

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build for production
pnpm build
```

## 🌐 Routes

- `/` - Landing page
- `/dashboard` - Upload and mint credentials
- `/verify` - Verify credentials by Token ID

## 💰 Revenue Model

- **€5/credential** for individuals to store
- **€50/month** for employers to verify
- **€200/month** for universities/institutions to issue

## 🎯 Target Market

- **280M migrants** globally
- **Universities** issuing degrees
- **Employers** verifying credentials
- **Professional certification bodies**

## 📈 Go-to-Market

1. Partner with refugee organizations
2. Pilot with universities in emerging markets
3. Scale to corporate HR departments

## 🔐 Security

- Blockchain-secured (immutable)
- IPFS-stored (decentralized)
- Wallet-based authentication
- Zero-knowledge proofs (future)

## 📄 License

© 2025 Proof by LexFlares S.A. All rights reserved.

## 🤝 Contact

Built by LexFlares S.A. - The team behind Atlas and Haven.

---

**Note**: This is an MVP with mock blockchain/IPFS integration. Production deployment requires:
1. Deploying ERC-721 contract to Polygon
2. Setting up Pinata API for IPFS
3. Connecting frontend to deployed contract
4. Adding real blockchain queries

