import axios from 'axios';

const api = axios.create({
    baseURL: `http://${window.location.hostname}:5001/api`, // Dynamically routes to whatever IP is in the browser URL bar
});

// Request interceptor for adding the bearer token
api.interceptors.request.use((config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const token = JSON.parse(userInfo).token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Response interceptor to handle 401 and 503 globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            if (error.response.status === 401) {
                // Only redirect if we are not already on login/signup to avoid loops
                if (window.location.pathname !== '/login' && window.location.pathname !== '/signup') {
                    localStorage.removeItem('userInfo');
                    window.location.href = '/login';
                }
            } else if (error.response.status === 503) {
                // Handle Maintenance Mode
                const message = error.response.data?.message || 'System is under maintenance.';
                
                // If it's a 503 and the user isn't a Super Admin, log them out
                const userInfo = localStorage.getItem('userInfo');
                if (userInfo) {
                    const parsedUser = JSON.parse(userInfo);
                    if (parsedUser.role !== 'Super Admin') {
                        localStorage.removeItem('userInfo');
                        window.location.href = `/login?maintenance=true&msg=${encodeURIComponent(message)}`;
                    }
                }
            }
        }
        return Promise.reject(error);
    }
);

export default api;
