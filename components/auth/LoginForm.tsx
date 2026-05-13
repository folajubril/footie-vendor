'use client';

import { useState } from 'react';
import Logo from '@/components/SVG/logo';
import GoogleIcon from '@/components/SVG/google';
import FacebookIcon from '@/components/SVG/faceBook';
import Input from '@/components/General/Input';
import Button from '@/components/General/Button';
import { useRouter } from 'next/navigation';
import { useLogin } from '@/hooks/auth/useLogin';
export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const { mutate, isPending, error } = useLogin();
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    setErrorMessage('');

    mutate(
      { email, password },
      {
        onSuccess: () => {
          router.push('/dashboard');
        },
        onError: (err: any) => {
          const msg = err.response?.data?.error || err.response?.data?.message || 'Login failed';
          setErrorMessage(typeof msg === 'string' ? msg : JSON.stringify(msg));
        }
      }
    );
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 md:px-0">
      <div className="bg-white pb-6 shadow-[0px_16px_32px_-12px_#0E121B1A] w-full max-w-[400px] h-fit rounded-3xl p-6 gap-5 flex flex-col items-center">
        <div>
          <Logo />
        </div>

        <p className=' text-[#525866] font-medium text-[14px]'>Please enter your details to login.</p>


        {errorMessage && (
          <div className="w-full mb-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-md text-sm text-center">
            {errorMessage}
          </div>
        )}

        <div className='w-full flex flex-col gap-3'>
          <div className=' flex flex-col gap-1'>
            <p className='text-[#0A0D14] text-[14px] font-medium '>Email Address</p>
            <Input
              type="email"
              name="email"
              placeholder='Enter email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className=' flex flex-col gap-1'>
            <p className='font-medium text-[14px] text-[#0A0D14]'>Password</p>
            <Input
              type="password"
              name="password"
              placeholder='Enter password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="text-start w-full flex gap-1 items-center">
          <p className='text-[#525866] text-[14px] font-normal'>Forgot password?</p>
          <a href="#" className="text-[14px] font-medium underline text-[#365903] hover:scale-105 transition-transform duration-200">
            Reset it
          </a>
        </div>
        <Button type="submit" onClick={() => handleSubmit({} as React.FormEvent)} className=" text-[#FFFFFF] w-full" disabled={isPending}>
          {isPending ? 'Logging in...' : 'Login'}
        </Button>
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-[#E2E4E9]"></div>
          <span className="px-1 text-[11px] text-[#868C98]">OR</span>
          <div className="flex-1 h-px bg-[#E2E4E9]"></div>
        </div>
        <div className=' w-full flex flex-col gap-3'>

          <div className='bg-[#FFFFFF] h-10 border border-[#E2E4E9] rounded-[10px] shadow-[0px_1px_2px_0px_#E4E5E73D] flex items-center justify-center px-3 cursor-pointer'>
            <GoogleIcon /> <p className='font-medium text-[14px] text-[#0A0D14] pl-2'>with Google</p>
          </div>
        </div>

        <div className='w-full flex items-center justify-center gap-1'>
          <p className='text-[#525866] text-[14px] text-center  font-normal'>Don't have an account?</p><span onClick={() => router.push('/auth/signup')} className="text-[14px] underline font-medium text-[#365903] hover:scale-105 transition-transform duration-200 cursor-pointer">Create an Account</span>
        </div>
      </div>
    </div>
  );
}