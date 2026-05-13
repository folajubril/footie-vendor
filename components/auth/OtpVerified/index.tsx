import GreenCheck from '@/components/SVG/greenCheck';
import React from 'react';
import Button from '@/components/General/Button';
import { useRouter } from 'next/dist/client/components/navigation';
import FlowerCheck from '@/components/SVG/flowerCheck';
export default function OnboardingSuccess() {
    const router = useRouter();

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-[#F6F8FA] bg-cover bg-center "
        >
            <div className="p-6 rounded-2xl border border-[#E2E4E9] shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] bg-[#FFFFFF] text-center w-[464px] h-fit flex flex-col items-center">
                <FlowerCheck />
                <h2 className="text-[20px] font-switzer font-normal text-[#0A0D14]  mt-4">OTP Verified</h2>
                <p className="text-[14px] font-switzer text-[#525866] font-normal mt-2 w-[342px]">
                    Your account has been verified successfully
                </p>
                <Button
                    className="cursor-pointer w-[236px] mt-8 rounded-lg text-white font-medium"
                    variant="primary"
                    onClick={() => { router.push('/Landing') }}
                >
                    Continue
                </Button>
            </div>
        </div>
    );

}