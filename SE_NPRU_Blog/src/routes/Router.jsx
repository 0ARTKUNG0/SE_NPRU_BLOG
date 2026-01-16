import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import CreatePost from "../pages/CreatePost";
import EditPost from "../pages/EditPost";
import Home from "../pages/Home";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import PostDetail from "../pages/PostDetail";
import Register from "../pages/Register";
import { UserContext } from "../context/user.context.jsx";
import { useContext } from "react";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { userInfo } = useContext(UserContext);
    const isAuthenticated = userInfo?.accessToken ? true : false;
    
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    
    return children;
};

// Guest Route Component (redirect to home if already logged in)
const GuestRoute = ({ children }) => {
    const { userInfo } = useContext(UserContext);
    const isAuthenticated = userInfo?.accessToken ? true : false;
    
    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }
    
    return children;
};

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "posts/:id",
                element: <PostDetail />
            },
            {
                path: "posts/create",
                element: (
                    <ProtectedRoute>
                        <CreatePost />
                    </ProtectedRoute>
                )
            },
            {
                path: "posts/:id/edit",
                element: (
                    <ProtectedRoute>
                        <EditPost />
                    </ProtectedRoute>
                )
            },
            {
                path: "login",
                element: (
                    <GuestRoute>
                        <Login />
                    </GuestRoute>
                )
            },
            {
                path: "register",
                element: (
                    <GuestRoute>
                        <Register />
                    </GuestRoute>
                )
            },
            {
                path: "404",
                element: <NotFound />
            },
            {
                path: "*",
                element: <NotFound />
            }
        ]
    }
]);

export default router;