import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

async function checkETHBalance(walletAddress) {
  try {
    // Setup provider
    const rpcUrl = process.env.RPC_URL || 'https://ethereum.publicnode.com';
    const provider = new ethers.JsonRpcProvider(rpcUrl);

    // Get ETH balance
    const balance = await provider.getBalance(walletAddress);

    // Format balance from wei to ETH
    const formattedBalance = ethers.formatEther(balance);

    console.log('\n=================================');
    console.log('ETH Balance Check');
    console.log('=================================');
    console.log(`Address: ${walletAddress}`);
    console.log(`Balance: ${formattedBalance} ETH`);
    console.log(`Raw Balance (Wei): ${balance.toString()}`);
    console.log('=================================\n');

    return {
      address: walletAddress,
      balance: formattedBalance,
      rawBalance: balance.toString()
    };

  } catch (error) {
    console.error('Error checking ETH balance:', error.message);
    throw error;
  }
}

// Main execution
const walletAddress = process.env.WALLET_ADDRESS || process.argv[2];

if (!walletAddress) {
  console.error('Please provide a wallet address!');
  console.log('Usage: node checkETHBalance.js <wallet_address>');
  console.log('Or set WALLET_ADDRESS in .env file');
  process.exit(1);
}

// Validate Ethereum address format
if (!ethers.isAddress(walletAddress)) {
  console.error('Invalid Ethereum address format!');
  process.exit(1);
}

checkETHBalance(walletAddress)
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
