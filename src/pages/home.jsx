import React from 'react';
import heroBg from '../assets/hero-bg.jpg';
function Home({ setPage }) {
  const heroStyle = {
    position: 'relative',
    backgroundImage: `url(${heroBg})`,
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    height: '75vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '20px',
    color: 'white'
  };
  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.55)', 
    zIndex: 1
  };
  const contentStyle = {
    position: 'relative',
    zIndex: 2
  };
  return (
    <header style={heroStyle}>
      <div style={overlayStyle}></div>
      
      <div style={contentStyle}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '15px', textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
          Taste the Tradition
        </h1>
        <p style={{ fontSize: '1.3rem', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px auto', textShadow: '1px 1px 4px rgba(0,0,0,0.6)' }}>
          Experience the finest Lebanese and Arabic flavors crafted with love.
        </p>
        <button 
          className="btn" 
          onClick={() => setPage('menu')} 
          style={{ 
            padding: '12px 35px', 
            backgroundColor: '#e67e22', 
            color: 'white', 
            border: 'none', 
            borderRadius: '25px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            fontSize: '1.1rem',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
            transition: 'background 0.2s'
          }}
        >
          Explore Menu
        </button>
      </div>
    </header>
  );
}
export default Home;