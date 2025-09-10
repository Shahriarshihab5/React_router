import React from 'react';
import { Link } from 'react-router-dom'; // ✅ Import Link for navigation

const Footer = () => {
    return (
        <div>
            <p>This is footer</p>
            <ul>
                <li>
                    <Link to="Settings">Settings in Footer</Link>
                </li>
            </ul>
        </div>
    );
};

export default Footer;
