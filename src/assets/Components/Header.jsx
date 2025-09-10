import React from 'react';
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <Link to='./Users'>Users</Link> <br />
        <Link to='/posts'>Posts</Link>
        <li><Link to="about">About</Link></li>
        <li><Link to="contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Header;
