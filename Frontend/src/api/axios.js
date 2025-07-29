import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true, // Enables sending cookies
});

// // Request Interceptor – attach access token
// API.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('accessToken');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response Interceptor – handle token refresh on 401
// API.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     // If token expired, try refreshing
//     if (
//       error.response?.status === 401 &&
//       !originalRequest._retry &&
//       !originalRequest.url.includes('/users/refresh-token')
//     ) {
//       originalRequest._retry = true;
//       try {
//         // Call your refresh-token endpoint
//         const res = await axios.get(
//           `${import.meta.env.VITE_API_BASE_URL}/users/refresh-token`,
//           { withCredentials: true }
//         );

//         const newAccessToken = res.data.accessToken;
//         localStorage.setItem('accessToken', newAccessToken);

//         // Retry original request with new token
//         originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
//         return API(originalRequest);
//       } catch (refreshErr) {
//         console.error('[Axios] Refresh failed:', refreshErr.message);
//         localStorage.removeItem('accessToken');
//         window.location.href = '/login';
//         return Promise.reject(refreshErr);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

export default API;

