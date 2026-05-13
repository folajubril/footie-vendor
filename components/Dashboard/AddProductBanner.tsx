import React from 'react';
import Button from '../General/Button';
import { useRouter } from 'next/navigation'; // Correct import for App Router

const AddProductBagIcon = () => (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" rx="16" fill="transparent" /> {/* Container check */}
        <g filter="url(#filter0_d_1_2)">
            <path d="M40 35H80V85C80 90.5228 75.5228 95 70 95H50C44.4772 95 40 90.5228 40 85V35Z" fill="#71B219" />
            <path d="M40 35H80V45H40V35Z" fill="#5F9E10" />
            <path d="M50 25C50 19.4772 54.4772 15 60 15C65.5228 15 70 19.4772 70 25V35H50V25Z" stroke="#71B219" strokeWidth="6" strokeLinecap="round" />
            {/* Plus Icon on the bag */}
            <circle cx="70" cy="75" r="12" fill="#FFFFFF" />
            <path d="M70 69V81" stroke="#71B219" strokeWidth="2" strokeLinecap="round" />
            <path d="M64 75H76" stroke="#71B219" strokeWidth="2" strokeLinecap="round" />

            {/* Simple decoration to look like the image (shopping bag) */}
            <path d="M40 40H80" stroke="#4C8508" strokeOpacity="0.1" />
        </g>
        <defs>
            <filter id="filter0_d_1_2" x="30" y="10" width="60" height="100" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="5" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_2" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_2" result="shape" />
            </filter>
        </defs>
    </svg>
); // Simplified representation

// Actually, I'll try to find a better SVG or make a simple clear one. 
// The image shows a green bag. 
// I'll stick to a clean SVG code.

const PlusIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 4.16666V15.8333" stroke="#0A0D14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4.16669 10H15.8334" stroke="#0A0D14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);


export default function AddProductBanner() {
    const router = useRouter();

    return (
        <div className="w-full bg-[#EAFAE4] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center relative overflow-hidden my-4 border border-[#D5E9C8]">
            {/* Content */}
            <div className="flex flex-col gap-3 z-10 max-w-xl">
                <h3 className="text-[#0A0D14] text-lg font-medium">Add your first product</h3>
                <p className="text-[#525866] text-sm leading-relaxed">
                    Start selling by adding products to your store. Once a product is live, you can begin receiving orders and tracking sales.
                </p>
                <div className="mt-2">
                    <button
                        onClick={() => router.push('/products/add')}
                        className="bg-white border border-[#E2E4E9] text-[#0A0D14] px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                    >
                        <PlusIcon />
                        Add product
                    </button>
                </div>
            </div>

            {/* Illustration - Using a simplified SVG representation of the bag */}
            <div className="hidden md:block relative z-10">
                {/* I will use a simple image tag if I had one, but I'll use inline SVG for now to match the "Bag with plus" look */}
                <svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Shadow */}
                    <ellipse cx="64" cy="110" rx="40" ry="8" fill="#365903" fillOpacity="0.1" />

                    {/* Bag Handle (Back) */}
                    <path d="M48 40 C48 24 80 24 80 40" stroke="#5F9E10" strokeWidth="8" strokeLinecap="round" />

                    {/* Bag Body */}
                    <rect x="28" y="40" width="72" height="70" rx="12" fill="#71B219" />
                    <path d="M28 52 H100" stroke="#5F9E10" strokeWidth="2" strokeOpacity="0.2" />

                    {/* Plus Button on Bag */}
                    <circle cx="86" cy="94" r="14" fill="#FFFFFF" stroke="#EAFAE4" strokeWidth="2" />
                    <path d="M86 88 V100" stroke="#71B219" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M80 94 H92" stroke="#71B219" strokeWidth="2.5" strokeLinecap="round" />

                    {/* Highlight */}
                    <path d="M34 44 H44" stroke="white" strokeWidth="2" strokeOpacity="0.3" strokeLinecap="round" />
                </svg>
            </div>

            {/* Background Decoration (optional, keeping it clean) */}
        </div>
    );
}
