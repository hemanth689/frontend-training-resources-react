import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from './components/Layout';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard'
import PrivateRoute from "./components/PrivateRoutes";
import Profile from "./pages/Profile";
import PublicRoute from "./components/PublicRoutes";
import NotFound from "./pages/NotFound";
import Users from "./pages/Users";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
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
    </BrowserRouter>
  );
}

/* 
index means it is a prop, Home page renders when parent route matches.
instead of writing path again it is like default page.
it is used in nested routes.
*/