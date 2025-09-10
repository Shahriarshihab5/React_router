import React from 'react';
import { Outlet ,Link} from 'react-router-dom'; // Add this import

const Dashboard = () => {
    return (
        <div>

            <h1>Dashboard</h1>
           <Link to="Timeliine">
           <button><h1>Go to time line</h1> </button>
           </Link>


            <Outlet /> {/* This renders the child route components */}

          
        </div>
    );
};

export default Dashboard;