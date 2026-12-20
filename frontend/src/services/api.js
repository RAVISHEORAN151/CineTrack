
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

// Attach JWT automatically to protected API requests.
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("cinetrack_token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Handle API errors consistently.
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error(
            "CineTrack API Error:",
            error.response?.data || error.message
        );

        return Promise.reject(error);
    }
);

export default api;
