import React from 'react';

const BalanceCard = ({ title, balance, symbol, color, icon }) => {
    return (
        <div
            className="glass-panel"
            style={{
                padding: '2rem',
                textAlign: 'left',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                fontSize: '10rem',
                opacity: 0.1,
                color: color
            }}>
                {icon}
            </div>

            <h3 style={{ color: '#aaa', margin: '0 0 10px 0', fontSize: '1.2rem' }}>
                {title}
            </h3>

            <div style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: 'white',
                textShadow: `0 0 20px ${color}`
            }}>
                {balance}
                <span style={{ fontSize: '1rem', marginLeft: '8px', opacity: 0.7 }}>
                    {symbol}
                </span>
            </div>
        </div>
    );
};

export default BalanceCard;
