import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Verify from './pages/Verify';
import HistoryPage from './pages/History';
import ReportView from './pages/ReportView';
import Community from './pages/Community';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import Feedback from './pages/Feedback';
import ForgotPassword from './pages/ForgotPassword';
import Security from './pages/Security';
import NotFound from './pages/NotFound';
import SidebarLayout from './components/SidebarLayout';
import AdminRoute from './components/AdminRoute';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminFeedback from './pages/admin/AdminFeedback';
import AdminNotifications from './pages/admin/AdminNotifications';
import SuperAdminRoute from './components/SuperAdminRoute';
import SuperAdminDashboard from './pages/admin/SuperAdminDashboard';

const queryClient = new QueryClient();

function AppContent() {
  const location = useLocation();
  const authRoutes = ['/dashboard', '/verify', '/history', '/community', '/settings', '/notifications', '/feedback', '/security'];
  const isAuthRoute = authRoutes.includes(location.pathname) || location.pathname.startsWith('/verify/') || location.pathname.startsWith('/report/');
  const isAdminRoute = location.pathname.startsWith('/admin') || location.pathname.startsWith('/super-admin');

  if (isAuthRoute) {
    return (
      <SidebarLayout>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/report/:id" element={<ReportView />} />
          <Route path="/community" element={<Community />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/security" element={<Security />} />
        </Routes>
      </SidebarLayout>
    );
  }

  if (isAdminRoute) {
    return (
      <AdminLayout>
        <Routes>
          <Route element={<AdminRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/feedback" element={<AdminFeedback />} />
            <Route path="/admin/notifications" element={<AdminNotifications />} />
          </Route>
          <Route element={<SuperAdminRoute />}>
            <Route path="/super-admin" element={<SuperAdminDashboard />} />
          </Route>
        </Routes>
      </AdminLayout>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
