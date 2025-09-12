import React from 'react';
import Header from '../Header.jsx';
import { Outlet , useNavigation,useLocation } from "react-router-dom";
import Footer from '../Footer/Footer.jsx';


const Home = () => {
    const navigation = useNavigation ();
const location = useLocation();
console.log(location);
    return (
        <div>
            <Header />
            {
                navigation.state === "loading" ? <p>Loading...</p> : <Outlet />
            }
           
            <Footer />
        </div>
    );
};

export default Home;
