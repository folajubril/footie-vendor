'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/General/Input';
import Button from '@/components/General/Button';
import CalendarIcon from '@/components/SVG/calendar';
import InfoIcon from '@/components/SVG/info';
import NigeriaFlag from '@/components/SVG/nigeria';
import Calendar from '@/components/General/Calendar';
import Logo from '../SVG/logo';
import GoogleIcon from '../SVG/google';
import { useSignup } from '@/hooks/auth/useSignup';

export default function SignUpForm() {
  const router = useRouter();
  const { mutate, statusCode, message, isPending } = useSignup();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    password: '',
  });

  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    mutate({
      name: formData.name,
      email: formData.email,
      phone: formData.phoneNumber,
      password: formData.password
    }, {
      onSuccess: () => {
        router.push(`/auth/phoneVerification?email=${encodeURIComponent(formData.email)}`);
      },
      onError: (err: any) => {
        // If the hook doesn't return the message in the 'message' variable correctly for some reason, 
        // fallback to extracting it here, although the hook wrapper should handle it.
        // But 'message' from hook is reactive state, checking hook again...
        // The hook returns { ...mutation, statusCode, message }. 
        // Ideally we rely on that, but onError is good for immediate side effects.
        const msg = err.response?.data?.error || err.response?.data?.message || 'Signup failed';
        setErrorMessage(typeof msg === 'string' ? msg : JSON.stringify(msg));
      }
    });
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white shadow-[0px_16px_32px_-12px_#0E121B1A] max-w-[400px] h-fit rounded-3xl p-6 flex gap-5 flex-col items-center">
        <div>
          <Logo />
        </div>
        <p className=' text-[#0A0D14] font-medium text-[20px] tracking-[-0.006em]'>Create an account</p>

        {statusCode === '800' && (
          <div className="w-full p-3 bg-red-100 border border-red-200 text-red-700 rounded-md text-sm text-center">
            {message}
          </div>
        )}

        <div className='w-full flex flex-col gap-4'>

          <div className='flex flex-col gap-1'>
            <div className='flex items-center gap-1'>
              <p className='text-[#0A0D14] text-[14px] font-medium'>Full Name</p>
            </div>
            <Input
              type="text"
              name="name"
              placeholder='Enter full name'
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className='flex flex-col gap-1'>
            <div className='flex items-center gap-1'>
              <p className='text-[#0A0D14] text-[14px] font-medium'>Email</p>
            </div>
            <Input
              type="email"
              name="email"
              placeholder='Enter email address'
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className='flex flex-col gap-1'>
            <div className='flex items-center gap-1'>
              <p className='text-[#0A0D14] text-[14px] font-medium'>Phone Number</p>
            </div>
            <div className='flex w-[352px] h-[40px] bg-white border border-[#E2E4E9] rounded-[10px] shadow-[0px_1px_2px_0px_#E4E5E73D]'>
              <div className='w-[80px] h-full  px-2 flex items-center justify-center gap-1 text-[14px] text-[#0A0D14] border-r border-[#E2E4E9]'>
                <NigeriaFlag width="16" height="16" />
                +234
              </div>
              <div className='flex-1 relative'>
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder='Phone number'
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className='w-full h-full px-3 text-[#0A0D14] text-[14px] placeholder:text-[#868C98] bg-transparent border-0 outline-none rounded-r-[10px]'
                />
                <button
                  type="button"
                  className="absolute right-[12px] top-1/2 transform -translate-y-1/2 cursor-pointer"
                >
                  <InfoIcon />
                </button>
              </div>
            </div>
          </div>

          <div className='flex flex-col gap-1'>
            <div className='flex items-center gap-1'>
              <p className='text-[#0A0D14] text-[14px] font-medium'>Password</p>
            </div>
            <Input
              type="password"
              name="password"
              placeholder='Enter password'
              value={formData.password}
              onChange={handleChange}
            />
          </div>

        </div>

        <Button variant={"primary"} type="submit" onClick={() => handleSubmit} className="w-full" disabled={isPending}>
          {isPending ? 'Creating Account...' : 'Continue'}
        </Button>
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-[#E2E4E9]"></div>
          <span className="px-1 text-[11px] text-[#868C98]">OR</span>
          <div className="flex-1 h-px bg-[#E2E4E9]"></div>
        </div>
        <div className=' w-full flex flex-col gap-3'>

          <div className='bg-[#FFFFFF] h-10 border border-[#E2E4E9] rounded-[10px] shadow-[0px_1px_2px_0px_#E4E5E73D] flex items-center justify-center px-3 cursor-pointer'>
            <GoogleIcon /> <p className='font-medium text-[14px] text-[#0A0D14] pl-2'>Signup with Google</p>
          </div>
        </div>
        <div className='w-full flex items-center justify-center '>
          <p className='text-[#525866] text-[14px] font-normal'>Have an account?</p>
          <span onClick={() => router.push('/')} className="text-[14px] underline font-medium text-[#365903] hover:scale-105 transition-transform duration-200 cursor-pointer ml-1">
            Login
          </span>
        </div>
      </div>
    </div>
  );
}