import { Navigate, Outlet } from 'react-router-dom';

const SuperAdminRoute = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    if (userInfo && userInfo.role === 'Super Admin') {
        return <Outlet />;
    }

    return <Navigate to="/dashboard" replace />;
};

export default SuperAdminRoute;
