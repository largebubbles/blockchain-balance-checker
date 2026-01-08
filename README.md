# USDC Balance Checker

A Node.js script to check the USDC token balance for any Ethereum address.

## Installation

```bash
npm install
```

## Usage

### Method 1: Command line argument
```bash
node checkUSDCBalance.js 0xYourWalletAddress
```

### Method 2: Using .env file
1. Copy `.env.example` to `.env`
2. Set your wallet address in the `.env` file
3. Run: `npm start`

### Method 3: Custom RPC URL
If you want to use your own RPC provider (Infura, Alchemy, etc.):
1. Create a `.env` file
2. Add your RPC URL:
   ```
   RPC_URL=https://mainnet.infura.io/v3/YOUR_PROJECT_ID
   ```

## Example

```bash
node checkUSDCBalance.js 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb

# Output:
# =================================
# USDC Balance Check
# =================================
# Address: 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
# Balance: 1234.567890 USDC
# Raw Balance: 1234567890
# Decimals: 6
# =================================
```

## Features

- Checks USDC balance on Ethereum Mainnet
- Uses ethers.js v6
- Supports custom RPC URLs
- Validates Ethereum addresses
- Shows both formatted and raw balance
- Can be configured via .env file or command line

## Notes

- USDC Contract: `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48` (Ethereum Mainnet)
- USDC has 6 decimal places
- Uses a public RPC by default (may be rate-limited)
