import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// IMPORTANT: Change this to your server IP when testing on physical device
// Use 10.0.2.2 for Android emulator, localhost for iOS simulator
const API_URL = 'http://192.168.1.54:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000, // 60 second timeout for ML processing
});

// Request interceptor - add token
api.interceptors.request.use(
    async (config) => {
        try {
            const token = await AsyncStorage.getItem('access_token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error getting token:', error);
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor - handle 401
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            // Clear tokens on auth failure
            await AsyncStorage.removeItem('access_token');
            await AsyncStorage.removeItem('user');
            // Navigation to login will be handled by AuthContext
        }
        return Promise.reject(error);
    }
);

export const setApiBaseUrl = (url: string) => {
    api.defaults.baseURL = url;
};

export default api;
