import GreenCheck from '@/components/SVG/greenCheck';
import React from 'react';
import Button from '@/components/General/Button';
import Image from 'next/image';
import { useRouter } from 'next/dist/client/components/navigation';
import shoesGliph from '@/public/Gliph/shoesGliph.png';

export default function OnboardingSuccess() {
    const router = useRouter();

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cove bg-[#F6F8FA] bg-center "
        >
            <div className="p-6 rounded-2xl bg-[#FFFFFF] text-center w-[495px] h-fit flex flex-col items-center">
                <Image src={shoesGliph} alt="Shoe Illustration" width={447} height={251} className='rounded-[12px]'/>


                <h2 className="text-[20px] font-semibold text-[#0A0D14]  mt-8">Welcome to Footies!</h2>
                <p className="text-[14px] text-[#525866] font-normal mt-1">
                    Footies connects you with thousands of shoemakers and cobblers ready to serve. Whether you’re selling handmade sneakers or offering repairs.                </p>
                <div className='w-full gap-4 flex mt-[35px]'>
                   
                    <Button
                        className="cursor-pointer  w-full rounded-lg text-white font-medium"
                        variant="primary"
                        onClick={() => { router.push('/dashboard') }}
                    >
                        Proceed to verify business
                    </Button>
                </div>
                {/* Add a button or link if needed */}
            </div>
        </div>
    );

}
