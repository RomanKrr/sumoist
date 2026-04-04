import axios from 'axios';
import { useAuth } from '@clerk/expo';
import { useEffect } from 'react';

// const API_URL = 'http://192.168.1.110:3000/api'; // твій сервер
const API_URL = 'https://sumoist.onrender.com/api';

const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
});

export const useApi = () => {
    const { getToken } = useAuth();

    useEffect(() => {
        const interceptors = api.interceptors.request.use(async (config) => {
            const token = await getToken();
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        });

        return () => api.interceptors.request.eject(interceptors);
    }, [getToken]);

    return api;
};