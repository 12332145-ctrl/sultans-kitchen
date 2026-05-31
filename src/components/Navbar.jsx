import React from 'react';
function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <div className="logo" style={{ cursor: 'pointer' }} onClick={() => setPage('home')}>
        Sultan’s Kitchen
      </div>
      <ul className="nav-links">
        <li><button onClick={() => setPage('home')}>Home</button></li>
        <li><button onClick={() => setPage('menu')}>Menu</button></li>
        <li><button onClick={() => setPage('about')}>About Us</button></li>
        <li><button onClick={() => setPage('contact')}>Contact</button></li>
      </ul>
    </nav>
  );
}
export default Navbar;