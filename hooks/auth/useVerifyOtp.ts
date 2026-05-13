
import { useMutation } from '@tanstack/react-query';
import axios from '@/lib/axios'; // Assuming axios instance is here
import { useRouter } from 'next/navigation';

export const useVerifyOtp = () => {
    const router = useRouter();

    const mutation = useMutation({
        mutationFn: async (data: { email: string; otp: string }) => {
            const response = await axios.post('/auth/verify-otp', data);
            return response.data;
        },
        onSuccess: (data) => {
            // Token is returned in data.token.access_token usually, based on previous AuthController logic
            // Check AuthController: 'token' => $this->respondWithToken($token)
            // respondWithToken returns ['access_token' => ...]

            const token = data.token.access_token;
            localStorage.setItem('token', token);
            document.cookie = `token=${token}; path=/; max-age=86400`; // Set cookie for middleware if needed

            // Redirect to dashboard or onboarding success
            router.push('/dashboard');
        },
    });

    return {
        mutate: mutation.mutate,
        isLoading: mutation.isPending,
        isError: mutation.isError,
        isSuccess: mutation.isSuccess,
        error: mutation.error,
    };
};
