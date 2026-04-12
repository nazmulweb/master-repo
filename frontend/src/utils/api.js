import axios from 'axios';

// Dynamically target backend URL (bypassed Docker-proxy blockages on port 3000)
const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const api = axios.create({
  baseURL: BACKEND_URL,
});

// Capture and resolve tenant data natively mapping into interceptors gracefully
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    const tenantSubdomain = localStorage.getItem('tenant_subdomain'); // Subdomain dynamically grabbed on POS boot

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (tenantSubdomain) {
      config.headers['x-tenant-subdomain'] = tenantSubdomain;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
