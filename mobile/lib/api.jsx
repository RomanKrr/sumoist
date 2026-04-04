import { useAuth } from '@clerk/expo';
import axios from 'axios';
import { use, useEffect } from 'react';

// const API_URL = 'http://192.168.0.101:3000/api';
const API_URL = 'https://sumoist.onrender.com/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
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

        return () => {
            api.interceptors.request.eject(interceptors);
        }
    }, [getToken]);

    return api;
};
