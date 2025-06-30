import { Routes, Route } from "react-router-dom";
import Layout from '../components/Appbar/index';
import Home from '../pages/Home';
import Register from '../pages/auth/screens/register';
import Login from '../pages/auth/screens/login';
import Dashboard from '../pages/user/screens/Dashboard'
import PrivateRoute from "../components/Appbar/routes/PrivateRoutes";
import Profile from "../pages/user/screens/Profile";
import PublicRoute from "../components/Appbar/routes/PublicRoutes";
import NotFound from "../pages/NotFound";
import Users from "../pages/user/screens/Users";

export default function PageRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="register" element={<PublicRoute><Register /></PublicRoute>} />
                <Route path="login" element={<PublicRoute><Login /></PublicRoute>} />
                <Route path="dashboard"
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    }
                />
                <Route path="profile"
                    element={
                        <PrivateRoute>
                            <Profile />
                        </PrivateRoute>
                    }
                />
                <Route path="users"
                    element={
                        <PrivateRoute>
                            <Users />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

/* 
index means it is a prop, Home page renders when parent route matches.
instead of writing path again it is like default page.
it is used in nested routes.
*/