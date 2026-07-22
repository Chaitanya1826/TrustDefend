import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    if (userInfo && (userInfo.role === 'Admin' || userInfo.role === 'Super Admin')) {
        return <Outlet />;
    } else if (userInfo) {
        // User is logged in but not an admin
        return <Navigate to="/dashboard" replace />;
    } else {
        // User is not logged in
        return <Navigate to="/login" replace />;
    }
};

export default AdminRoute;
