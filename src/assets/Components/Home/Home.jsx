import React from 'react';
import Header from '../Header.jsx';
import { Outlet } from "react-router-dom";
import Footer from '../Footer/Footer.jsx';

const Home = () => {
    return (
        <div>
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Home;
