import { useMutation } from '@tanstack/react-query';
import api from '@/lib/axios';

export const useSignup = () => {
    const mutation = useMutation({
        mutationFn: async (data: any) => {
            const response = await api.post('/auth/register/vendor', data);
            return response.data;
        },
        onSuccess: (data) => {
            if (data.token && data.token.access_token) {
                localStorage.setItem('token', data.token.access_token);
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
        message = 'Registration Successful';
    } else if (mutation.isError) {
        statusCode = '800';
        message = (mutation.error as any).response?.data?.message || (mutation.error as any).response?.data?.error || mutation.error.message || 'Registration failed';
    }

    return { ...mutation, statusCode, message };
};
