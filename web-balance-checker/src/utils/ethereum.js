import { ethers } from 'ethers';

// Ethereum Mainnet Config
const USDC_CONTRACT_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';
const ERC20_ABI = [
    'function balanceOf(address owner) view returns (uint256)',
    'function decimals() view returns (uint8)',
    'function symbol() view returns (string)'
];

// Reliable Public RPCs
const PUBLIC_RPC_URLS = [
    'https://eth.public-rpc.com',
    'https://rpc.ankr.com/eth',
    'https://cloudflare-eth.com'
];

export const getProvider = () => {
    // If user has MetaMask/Wallet, use it (better limits)
    if (window.ethereum) {
        return new ethers.BrowserProvider(window.ethereum);
    }
    // Fallback to random public RPC to distribute load
    const randomRpc = PUBLIC_RPC_URLS[Math.floor(Math.random() * PUBLIC_RPC_URLS.length)];
    return new ethers.JsonRpcProvider(randomRpc);
};

export const fetchBalances = async (address) => {
    try {
        if (!ethers.isAddress(address)) {
            throw new Error('Invalid Ethereum address format');
        }

        const provider = getProvider();

        // Fetch ETH Balance
        const ethBalanceWei = await provider.getBalance(address);
        const ethBalance = ethers.formatEther(ethBalanceWei);

        // Fetch USDC Balance
        const usdcContract = new ethers.Contract(USDC_CONTRACT_ADDRESS, ERC20_ABI, provider);
        const [usdcBalanceRaw, decimals] = await Promise.all([
            usdcContract.balanceOf(address),
            usdcContract.decimals()
        ]);
        const usdcBalance = ethers.formatUnits(usdcBalanceRaw, decimals);

        return {
            eth: ethBalance,
            usdc: usdcBalance
        };
    } catch (error) {
        console.error('Balance fetch error:', error);
        throw error;
    }
};
