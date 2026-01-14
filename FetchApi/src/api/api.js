import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api/v1', // Update with your backend URL
    withCredentials: true, // Crucial for sending cookies
});

// Response interceptor to handle token refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If error is 401 and it's not the refresh-token or login request itself
        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url.includes('/users/refresh-token') &&
            !originalRequest.url.includes('/users/login')
        ) {
            originalRequest._retry = true;

            try {
                // Call the refresh token endpoint
                await axios.post(
                    'http://localhost:5000/api/v1/users/refresh-token',
                    {},
                    { withCredentials: true }
                );

                // If successful, retry the original request
                return api(originalRequest);
            } catch (refreshError) {
                // Refresh token expired or invalid
                console.error('Refresh token failed:', refreshError);
                // Redirect to login or clear auth state if needed
                // window.location.href = '/login'; 
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
