import "./Navbar.css";
import React from "react";
import { Link } from "react-router";

export default function Navbar(props) {
  return (
    <nav className={`navbar_main ${props.mode === 'dark' ? 'dark-mode' : ''}`}>
      <div className="navbar_logo">
        <h1>TextUtils</h1>
      </div>
      <ul className="navbar_items">
        <li><Link className="nav-item1" to="/Textform">Home</Link></li>
        <li><Link className="nav-item2" to="/About">About</Link></li>
      </ul>
      <div className="navbar_toggle">
        <input
          type="checkbox"
          checked={props.mode === 'dark'}
          onChange={props.toggleMode}
          id="switchDisabledLabel"
          role="switch"
        />
        <label htmlFor="switchDisabledLabel">Enable DarkMode</label>
      </div>
    </nav>
  );
}
