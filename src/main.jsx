import React from 'react'
import ReactDOM from 'react-dom/client'
import { StrictMode } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'

// Pages
import Home from './assets/Components/Home/home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Users from './assets/Components/Users/Users.jsx'
import Settings from './assets/Components/Settings/Settings.jsx'
import UserDetails from './assets/Components/userDetails/UserDetails.jsx'
import Posts from './assets/Components/Posts/Posts.jsx'
import PostDetails from './assets/Components/PostDetails/PostDetails.jsx'
import ErrorPage from './assets/ErrorPage/ErrorPage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement:<ErrorPage></ErrorPage>,
    children: [
      {
        path: 'about',   
        element: <About />
      },
      {
        path: 'contact', 
        element: <Contact />
      },
      {
        path: 'Users', 
        loader :()=> fetch('https://jsonplaceholder.typicode.com/users'),
        element: <Users></Users>
      },
      {path:'/user/:id',
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`),
        element:<UserDetails></UserDetails>


      },
      {
        path: 'Settings', 
        element: <Settings></Settings>
      },
      {
        path:'/posts',
        loader:() =>fetch('https://jsonplaceholder.typicode.com/posts'),
        element:<Posts></Posts>,


      },
      {
        path:'/post/:postId',
        loader:({params})=>fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        element:<PostDetails></PostDetails>,
      },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
