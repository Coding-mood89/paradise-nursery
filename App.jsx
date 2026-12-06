import React from 'react';
import './App.css';

function App() {
  const handleGetStarted = () => {
    // You can add routing logic here later (e.g., navigate to the product page)
    alert("Welcome to Paradise Nursery! Let's find your perfect plant.");
  };

  return (
    <div className="landing-page">
      <h1>Paradise Nursery</h1>
      <p>Bring nature indoors with our beautiful, high-quality houseplants. Find your perfect green companion today.</p>
      <button 
        onClick={handleGetStarted}
        style={{
          padding: '15px 30px',
          fontSize: '1.2rem',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '20px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.2)'
        }}
      >
        Get Started
      </button>
    </div>
  );
}

export default App;