import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar"> 
      <ul>
        <li>
          <Link to="/cocina">Cocina</Link>
        </li>
        <li>
          <Link to="/comedor">Comedor</Link>
        </li>
        <li>
          <Link to="/">Lobby</Link>
        </li>
        <li>
          <Link to="/biblioteca">Biblioteca</Link>
        </li>
        <li>
          <Link to="/proyecto">Proyecto</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
