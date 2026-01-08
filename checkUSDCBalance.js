import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

// USDC Contract Address on Ethereum Mainnet
const USDC_CONTRACT_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';

// Minimal ABI for ERC-20 balanceOf and decimals functions
const ERC20_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)'
];

async function checkUSDCBalance(walletAddress) {
  try {
    // Setup provider (using Infura, Alchemy, or your preferred RPC)
    const rpcUrl = process.env.RPC_URL || 'https://ethereum.publicnode.com';
    const provider = new ethers.JsonRpcProvider(rpcUrl);

    // Create contract instance
    const usdcContract = new ethers.Contract(
      USDC_CONTRACT_ADDRESS,
      ERC20_ABI,
      provider
    );

    // Get token decimals and symbol
    const [decimals, symbol] = await Promise.all([
      usdcContract.decimals(),
      usdcContract.symbol()
    ]);

    // Get balance
    const balance = await usdcContract.balanceOf(walletAddress);

    // Format balance (USDC has 6 decimals)
    const formattedBalance = ethers.formatUnits(balance, decimals);

    console.log('\n=================================');
    console.log('USDC Balance Check');
    console.log('=================================');
    console.log(`Address: ${walletAddress}`);
    console.log(`Balance: ${formattedBalance} ${symbol}`);
    console.log(`Raw Balance: ${balance.toString()}`);
    console.log(`Decimals: ${decimals}`);
    console.log('=================================\n');

    return {
      address: walletAddress,
      balance: formattedBalance,
      rawBalance: balance.toString(),
      decimals: Number(decimals),
      symbol: symbol
    };

  } catch (error) {
    console.error('Error checking USDC balance:', error.message);
    throw error;
  }
}

// Main execution
const walletAddress = process.env.WALLET_ADDRESS || process.argv[2];

if (!walletAddress) {
  console.error('Please provide a wallet address!');
  console.log('Usage: node checkUSDCBalance.js <wallet_address>');
  console.log('Or set WALLET_ADDRESS in .env file');
  process.exit(1);
}

// Validate Ethereum address format
if (!ethers.isAddress(walletAddress)) {
  console.error('Invalid Ethereum address format!');
  process.exit(1);
}

checkUSDCBalance(walletAddress)
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
