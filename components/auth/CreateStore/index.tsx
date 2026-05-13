'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/General/Input';
import Button from '@/components/General/Button';
import CheckBoxSelectedIcon from "../../SVG/checkBoxSelected";
import CheckBoxDefault from "../../SVG/checkBoxDefault";
import CheckedBox from '../../SVG/checkedBox';
import UncheckedBox from '../../SVG/uncheckedBox';
import ChevronDownNoOutline from '../../SVG/chevronDownNoOutline';

export default function CreateStore() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        storeName: '',
        storeLocation: '',
        termsAccepted: false,
        accountType: 'business',
        hasPhysicalStore: true
    });
    const [states, setStates] = useState<string[]>([]);

    useEffect(() => {
        fetch('https://nga-states-lga.onrender.com/fetch')
            .then(res => res.json())
            .then(data => setStates(data))
            .catch(err => console.error('Error fetching states:', err));
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        router.push('/auth/StoreCreationSuccess');
        console.log('Sign up:', formData);
    };

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-[#F6F8FA] px-4">
            <div className="bg-white shadow-[0px_16px_32px_-12px_#0E121B1A] w-full max-w-[427px] h-fit rounded-3xl p-6 flex gap-5 flex-col items-center">
                <div className='gap-1'>
                    <p className='text-[#0A0D14] font-medium text-[20px] tracking-[-0.006em]'>You're almost ready to create your store</p>
                    <p className='font-medium text-[#868C98] text-[14px]'>Let's set up your store with some quick info about your business.</p>
                </div>

                <div className='justify-start w-full flex flex-col mb-2'>
                    <p className='text-[#0A0D14] font-medium font-Inter text-[14px] mb-4'>Account Type</p>
                    <div className='flex gap-2 items-start justify-start cursor-pointer mb-3' onClick={() => setFormData({ ...formData, accountType: 'business' })}>
                        {formData.accountType === 'business' ? <CheckBoxSelectedIcon /> : <CheckBoxDefault />}
                        <div className='flex flex-col gap-1'>
                            <p className='font-medium text-[14px]'>Business account</p>
                            <span className='text-[#868C98] text-[12px]'>Ideal if you're creating a store for a business or organization.</span>
                        </div>
                    </div>
                    <div className='flex gap-2 items-start justify-start cursor-pointer' onClick={() => setFormData({ ...formData, accountType: 'individual' })}>
                        {formData.accountType === 'individual' ? <CheckBoxSelectedIcon /> : <CheckBoxDefault />}
                        <div className='flex flex-col gap-1'>
                            <p className='font-medium text-[14px]'>Individual</p>
                            <span className='text-[#868C98] text-[12px]'>Ideal if you're creating a store for an individual creator.</span>
                        </div>
                    </div>
                </div>

                <div className='w-full flex flex-col gap-4'>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[#0A0D14] text-[14px] font-medium'>Store Name</p>
                        <Input
                            type="text"
                            placeholder='Enter store name'
                            value={formData.storeName}
                            onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                        />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p className='text-[#0A0D14] text-[14px] font-medium'>Store Location</p>
                        <div className='relative'>
                            <select
                                value={formData.storeLocation}
                                onChange={(e) => setFormData({ ...formData, storeLocation: e.target.value })}
                                className='w-full px-3 py-2 border border-[#E2E4E9] rounded-lg appearance-none bg-white text-[#0A0D14] text-[14px] pr-10'
                            >
                                <option value=''>Select state</option>
                                {states.map((state) => (
                                    <option key={state} value={state}>{state}</option>
                                ))}
                            </select>
                            <div className='absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none'>
                                <ChevronDownNoOutline />
                            </div>
                        </div>
                    </div>
                </div>

                <div className='justify-start w-full flex flex-col mb-2'>
                    <p className='text-[#0A0D14] font-medium font-Inter text-[14px] mb-4'>Do you have a physical store</p>
                    <div className='flex gap-2 items-start justify-start cursor-pointer mb-3' onClick={() => setFormData({ ...formData, hasPhysicalStore: true })}>
                        {formData.hasPhysicalStore ? <CheckBoxSelectedIcon /> : <CheckBoxDefault />}
                        <p className='text-[#0A0D14] font-normal text-[14px]'>Yes, I have a store</p>
                    </div>
                    <div className='flex gap-2 items-start justify-start cursor-pointer' onClick={() => setFormData({ ...formData, hasPhysicalStore: false })}>
                        {!formData.hasPhysicalStore ? <CheckBoxSelectedIcon /> : <CheckBoxDefault />}
                        <p className='text-[#0A0D14] font-normal text-[14px]'>No, I don't have a physical store yet</p>
                    </div>
                </div>

                <div className='w-full'>
                    <div className='flex items-center gap-2 mt-2'>
                        <div onClick={() => setFormData({ ...formData, termsAccepted: !formData.termsAccepted })} className='cursor-pointer'>
                            {formData.termsAccepted ? <CheckedBox /> : <UncheckedBox />}
                        </div>
                        <p className='text-[#525866] text-[14px] font-medium'>
                            I agree to Footies<span className='text-[#365903] underline'> terms and conditions </span>and seller's contract
                        </p>
                    </div>
                </div>

                <Button variant={"primary"} type="button" onClick={() => handleSubmit({} as React.FormEvent)} className="w-full cursor-pointer">
                    Continue
                </Button>
            </div>
        </div>
    );
}
