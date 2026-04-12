// import axios from 'axios';
// import { useAuth } from '@clerk/expo';
// import { useEffect } from 'react';

// // const API_URL = 'http://192.168.1.110:3000/api'; // твій сервер
// const API_URL = 'https://sumoist.onrender.com/api';

// const api = axios.create({
//     baseURL: API_URL,
//     headers: { 'Content-Type': 'application/json' },
// });

// export const useApi = () => {
//     const { getToken } = useAuth();

//     useEffect(() => {
//         const interceptors = api.interceptors.request.use(async (config) => {
//             const token = await getToken();
//             if (token) {
//                 config.headers.Authorization = `Bearer ${token}`;
//             }
//             return config;
//         });

//         return () => api.interceptors.request.eject(interceptors);
//     }, [getToken]);

//     return api;
// };


import axios from 'axios';
import { useAuth } from '@clerk/expo';
import { useEffect } from 'react';

const API_URL = 'https://sumoist.onrender.com/api';

const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
});

let interceptorId = null;

export const useApi = () => {
    const { getToken } = useAuth();

    useEffect(() => {
        // ❗️щоб не додавати interceptor 100 разів
        if (interceptorId !== null) return;

        interceptorId = api.interceptors.request.use(
            async (config) => {
                try {
                    const token = await getToken().catch(() => null);

                    if (token) {
                        config.headers.Authorization = `Bearer ${token}`;
                    }
                } catch (err) {
                    // ❗️не валимо request
                    console.log("Token error:", err);
                }

                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        return () => {
            if (interceptorId !== null) {
                api.interceptors.request.eject(interceptorId);
                interceptorId = null;
            }
        };
    }, [getToken]);

    return api;
};