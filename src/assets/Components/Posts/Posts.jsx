import React from 'react';
import { useLoaderData } from 'react-router-dom';

const Posts = () => {
    
    const posts = useLoaderData();

    return (

        <div>
            
        <h1>Posts: {posts.length}</h1>

        </div>
    );
};

export default Posts;