import React from 'react';
import './user.css';   
import { Link } from 'react-router-dom'; 
const User = ({ user }) => {
    const {id, name, email, phone } = user;

    return (
        <div className="user-card">
            <h2>{name}</h2>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
            <Link to={`/user/${id}`}>Show Details </Link>
            <Link to={`/user/${id}`}>Click me</Link>
        </div>
    );
};

export default User;
