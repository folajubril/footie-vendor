import { useMutation } from '@tanstack/react-query';
import api from '@/lib/axios';

export const useLogin = () => {
    const mutation = useMutation({
        mutationFn: async (credentials: any) => {
            const response = await api.post('/auth/login', credentials);
            return response.data;
        },
        onSuccess: (data) => {
            if (data.access_token) {
                localStorage.setItem('token', data.access_token);
            }
        },
    });

    let statusCode = '';
    let message = '';

    if (mutation.isPending) {
        statusCode = '100';
        message = 'Loading...';
    } else if (mutation.isSuccess) {
        statusCode = '200';
        message = 'Login Successful';
    } else if (mutation.isError) {
        statusCode = '800';
        message = (mutation.error as any).response?.data?.message || (mutation.error as any).response?.data?.error || mutation.error.message || 'Login failed';
    }

    return { ...mutation, statusCode, message };
};
