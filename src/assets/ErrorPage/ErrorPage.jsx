import React from 'react';
import { useRouteError } from 'react-router-dom';
import { Link } from "react-router-dom";
const ErrorPage = () => {
    const error = useRouteError();
    console.log(error);
    return (
        <div>
            <h1>Opps!!!!</h1>
            <p>{error.statusText || error.message}</p>
            {
                error.status ===404 && <div>
                    
                    <h3>Page not found</h3>
                    <h3>Go back where you  from</h3>
                    <Link to='/'> <button>Home</button></Link>

                     </div>
            }
        </div>
    );
};

export default ErrorPage;