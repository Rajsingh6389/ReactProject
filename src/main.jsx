import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import LoginPage from './Component/Login.jsx'
import SignUp from './Component/SignUp.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import CreatePost from './PostList/CreatePost.jsx'
import PostDetail from './PostList/PostDetail.jsx'
import EditPost from './PostList/EditPost.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/login',
        element: <LoginPage />
      },
      {
        path: '/signup',
        element: <SignUp />
      },

      {
        path: '/CreatePost',
        element: <CreatePost />
      },
      {
        path: "/post/:id",
        element: <PostDetail />
      },
      {
        path: "/post/EditPost/:id",
        element: <EditPost />
      }

    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
)
