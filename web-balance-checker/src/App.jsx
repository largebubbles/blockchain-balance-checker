import React, { useState } from 'react';
import './styles/index.css';
import BalanceCard from './components/BalanceCard';
import { fetchBalances } from './utils/ethereum';

function App() {
  const [address, setAddress] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!address) return;

    setLoading(true);
    setError('');
    setData(null);

    try {
      const result = await fetchBalances(address);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch balances');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Crypto Balance Checker</h1>
      <p style={{ color: '#ccc', marginBottom: '2rem' }}>
        Instantly verify ETH and USDC holdings on Ethereum Mainnet
      </p>

      <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
        <input
          type="text"
          className="input-field"
          placeholder="Enter Ethereum Wallet Address (0x...)"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
        />

        <button
          className="t-button"
          onClick={handleCheck}
          disabled={loading || !address}
          style={{ width: '100%', marginTop: '1rem' }}
        >
          {loading ? 'Scanning Blockchain...' : 'Check Balance'}
        </button>

        {error && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'rgba(255, 59, 48, 0.2)',
            border: '1px solid rgba(255, 59, 48, 0.5)',
            borderRadius: '8px',
            color: '#ff6b6b'
          }}>
            ⚠️ {error}
          </div>
        )}
      </div>

      {data && (
        <div className="grid-container">
          <BalanceCard
            title="Ethereum"
            balance={parseFloat(data.eth).toFixed(4)}
            symbol="ETH"
            color="#627eea"
            icon="♦"
          />
          <BalanceCard
            title="USD Coin"
            balance={parseFloat(data.usdc).toFixed(2)}
            symbol="USDC"
            color="#2775ca"
            icon="$"
          />
        </div>
      )}
    </div>
  );
}

export default App;
