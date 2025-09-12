import React from 'react';
import { useLoaderData } from 'react-router-dom';
import User from '../User/User';
import Post from '../post/Post';
const Posts = () => {
    
    const posts = useLoaderData();

    return (

        <div>
            
        <h1>Posts: {posts.length}</h1>
        <div className='.user'>
            {
                posts.map(post => <Post post={post} key={post.id}></Post>)
            }
        </div>

        </div>
    );
};

export default Posts;