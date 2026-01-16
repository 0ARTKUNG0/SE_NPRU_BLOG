import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import router from './routes/Router';
import { UserContextProvider } from './context/user.contextProvider.jsx';
import './styles/layout.css';
import './styles/home.css';
import './styles/post.css';
import './styles/auth.css';
import './styles/form.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContextProvider>
      <RouterProvider router={router} />
    </UserContextProvider>
  </StrictMode>,
)
