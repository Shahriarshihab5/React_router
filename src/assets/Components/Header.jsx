import React from 'react';
import { Link, NavLink } from "react-router-dom";
import './header.css'
const Header = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>

        <NavLink to='/users'>Users</NavLink> <br />
        <NavLink to='/posts'>Posts</NavLink>
        <li><Link to="about">About</Link></li>
        <li><Link to="contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Header;
