'use client';

import CalendarOutlineIcon from '../SVG/calenderOutline';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import Image from 'next/image';
import ShoeImage from '@/public/emptyState.png'; // Using placeholder for now, or use a generic shoe icon/image if available.

// Since I don't have individual product images, I'll use a placeholder or the same image for now
// In a real app these would be dynamic URLs.

const topProducts = [
    { name: 'Suede Brown', units: 300 },
    { name: 'Italian Brown Palm', units: 220 },
    { name: 'Trail Blazer', units: 180 },
    { name: 'Nike Blaze Red', units: 150 },
    { name: 'Nike Sneakers', units: 90 },
    { name: 'Brogues Classic', units: 90 },
];

export default function TopProducts() {
    return (
        <div className="w-full lg:w-[35%] bg-white rounded-2xl border border-[#E2E4E9] p-5 shadow-[0_2px_4px_0_#1B1C1D0A] flex flex-col h-[380px]">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-[#0A0D14] text-[16px] font-semibold">Top 6 Sold Product</h3>
                <div className='p-1.5 items-center rounded-xl border justify-between border-[#E2E4E9] bg-white w-[100px] h-8 flex gap-1.5 text-[#525866] cursor-pointer hover:bg-gray-50'>
                    <CalendarOutlineIcon />
                    <p className='text-normal text-[12px]'>Weekly</p>
                    <ChevronDownNoOutline fill="#525866" width='8' height='8' />
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1">
                {topProducts.map((product, index) => (
                    <div key={index} className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            {/* Placeholder Image Box */}
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
                                {/* <Image ... />  Using a simple gray box or icon if invalid image */}
                                {/* Using a rough placeholder SVG since I don't have the specific shoe images */}
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20.42 10.66L17.5 4.83C17.2 4.23 16.5 3.9 15.9 4.1L13.7 4.9C13.2 5.1 12.8 5.4 12.6 5.8L10.3 11.4" stroke="#525866" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M4 14C4 16.2091 5.79086 18 8 18H18C20.2091 18 22 16.2091 22 14V14C22 11.7909 20.2091 10 18 10H8C5.79086 10 4 11.7909 4 14V14Z" stroke="#525866" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M4 14L8 14" stroke="#525866" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span className="text-[#0A0D14] text-sm font-medium">{product.name}</span>
                        </div>
                        <span className="text-[#525866] text-sm">{product.units} units sold</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
