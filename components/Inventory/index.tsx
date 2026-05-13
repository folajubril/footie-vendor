'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import Button from '../General/Button'; // Assuming we have this
import ProductTable from '@/components/Inventory/ProductTable';
import SearchIcon from '../SVG/searchIcon';
import FilterIcon from '../SVG/FilterIcon';
import SortIcon from '../SVG/SortIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import BoxArrowIcon from '../SVG/boxArrowDown'; // Using BoxArrow as "Products" icon for now, or InventoryIcon if preferred
import EmptyInventory from '../SVG/EmptyInventory';
import ProductDetailsSidepanel from './ProductDetailsSidepanel';

export default function Inventory() {
    const router = useRouter();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products');
    const [showProductDetails, setShowProductDetails] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);

    // Test data for inventory table
    const [products, setProducts] = useState<any[]>([
        {
            id: 1,
            name: 'Chelsea Boot',
            category: 'Male Boots',
            price: '₦27,000',
            stock: 287,
            stockStatus: 'Normal',
            total: '₦630,000',
            description: 'A premium handcrafted Chelsea Boot made with 100% genuine leather, designed for comfort and durability. Perfect for formal and casual wear.',
            images: ['/chelsea-boot.png', '/chelsea-boot.png'],
            lowStockThreshold: 100,
            variations: [
                { variant: 'Blue', quantity: 120, unitPrice: '₦27,000' },
                { variant: 'Green', quantity: 48, unitPrice: '₦45,000' },
                { variant: 'Suede Brown', quantity: 95, unitPrice: '₦15,500' }
            ]
        },
        { id: 2, name: 'Tundra Work Boots', category: 'Boots', price: '₦27,000', stock: 10, stockStatus: 'Critical', total: '₦1,750,000' },
        { id: 3, name: 'Starlight Stilettos', category: 'Heels', price: '₦27,000', stock: 28, stockStatus: 'Low', total: '₦1,980,000' },
        { id: 4, name: 'Momentum Cross-Trainers', category: 'Athletic', price: '₦27,000', stock: 42, stockStatus: 'Normal', total: '₦1,200,000' },
        { id: 5, name: 'Executive Oxfords', category: 'Formal', price: '₦27,000', stock: 0, stockStatus: 'Critical', total: '₦550,000' },
        { id: 6, name: 'Apex Trail Runners', category: 'Running', price: '₦27,000', stock: 9, stockStatus: 'Critical', total: '₦1,450,000' },
        { id: 7, name: 'Coastal Flip-Flops', category: 'Sandals', price: '₦27,000', stock: 28, stockStatus: 'Normal', total: '₦890,000' },
        { id: 8, name: 'Urban Trail Sneakers', category: 'Sports', price: '₦19,500', stock: 35, stockStatus: 'Normal', total: '₦877,500' },
        { id: 9, name: 'Classic Leather Boots', category: 'Formal', price: '₦45,000', stock: 15, stockStatus: 'Low', total: '₦990,000' },
        { id: 10, name: 'Sustainable Running Shoes', category: 'Sports', price: '₦15,500', stock: 30, stockStatus: 'Normal', total: '₦620,000' },
        { id: 11, name: 'Recycled Material Sandals', category: 'Casual', price: '₦8,200', stock: 50, stockStatus: 'Normal', total: '₦574,000' },
    ]);

    const handleProductClick = (product: any) => {
        setSelectedProduct(product);
        setShowProductDetails(true);
    };

    return (
        <div className="min-h-screen bg-[#F6F8FA]">
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-[16px] font-medium text-[#0A0D14]">Inventory</h1>

                    <div className="hidden md:block flex-1 max-w-md mx-8">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full lg:w-[320px] h-9 pl-10 pr-4 py-2 bg-[#F6F8FA] rounded-xl text-sm focus:outline-none focus:border-none"
                            />
                            <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                <SearchIcon />
                            </div>
                        </div>
                    </div>

                    {/* User profile / notification area would go here if not handled by layout, 
                        but effectively the layout handles the top bar. 
                        Wait, the design shows "Inventory" at the top left where "Dashboard" usually is.
                        And the main content area has "Products" header.
                        The Layout handles the top "Inventory" text if we pass it or if it detects route?
                        Looking at DashboardLayout, it has a sidebar. 
                        The Dashboard page had its own Header inside the "main-dashboard" div.
                        
                        I should replicate the Header structure from Dashboard/index.tsx if consistent.
                    */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-[#F6F8FA] rounded-lg cursor-pointer">
                            <NotificationIcon />
                        </button>

                        <div className="relative gap-3 flex items-center">
                            <button
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                className="flex items-center gap-3 p-2 hover:bg-[#F6F8FA] rounded-lg cursor-pointer"
                            >
                                <Image src={UserImage} alt="User Icon" width={32} height={32} className='rounded-[12px]' />
                                <span className="text-sm font-medium text-[#0A0D14]">Ayodele Owoetoni</span>
                                <ChevronDownNoOutline width='12' height='8' fill="#525866" />
                            </button>

                            {showProfileMenu && (
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-[#E2E4E9] rounded-lg shadow-lg py-2 z-10">
                                    <a href="/profile" className="block px-4 py-2 text-sm text-[#525866] hover:bg-[#F6F8FA]">Profile</a>
                                    <a href="/settings" className="block px-4 py-2 text-sm text-[#525866] hover:bg-[#F6F8FA]">Settings</a>
                                    <a href="/logout" className="block px-4 py-2 text-sm text-[#525866] hover:bg-[#F6F8FA]">Logout</a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            <div className="">
                <div className="bg-white  border-[#E2E4E9] border-t p-5 shadow-[0_2px_4px_0_#1B1C1D0A] min-h-[600px]">
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                        <div className="flex items-center gap-2">
                            <BoxArrowIcon /> {/* Placeholder for the icon next to Products */}
                            <h2 className="text-[#0A0D14] text-lg font-semibold">Products</h2>
                        </div>
                        <div>
                            <Button
                                variant="primary"
                                className="flex items-center gap-2 px-4 py-2 bg-[#365903] text-white rounded-xl"
                                onClick={() => router.push('/inventory/create')}
                            >
                                Add Inventory
                                <ChevronDownNoOutline fill="white" width="10" height="10" /> {/* Design has arrow? actually just "Add Inventory" usually has plus or nothing. Image shows Chevron? No, I'll check image. Image shows just "Add Inventory" with dropdown arrow? Yes "v". */}
                            </Button>
                        </div>
                    </div>

                    {/* Controls Section: Tabs, Search, Filter, Sort */}
                    <div className="flex flex-col gap-4 mb-6">
                        {/* Tabs */}
                        <div className="flex gap-1 bg-[#F6F8FA] p-1 rounded-xl w-fit">
                            <button
                                onClick={() => setActiveTab('products')}
                                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'products' ? 'bg-white text-[#0A0D14] shadow-sm' : 'text-[#525866] hover:bg-gray-200/50'}`}
                            >
                                Products
                            </button>
                            <button
                                onClick={() => setActiveTab('categories')}
                                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'categories' ? 'bg-white text-[#0A0D14] shadow-sm' : 'text-[#525866] hover:bg-gray-200/50'}`}
                            >
                                Categories
                            </button>
                        </div>

                        {/* Search, Filter, Sort Row */}
                        <div className="flex flex-col md:flex-row justify-between gap-3">
                            <div className="relative w-full md:max-w-md">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="w-full h-10 pl-10 pr-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                                />
                                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                    <SearchIcon width="16" height="16" />
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button className="flex items-center justify-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer">
                                    <FilterIcon />
                                    Filter
                                </button>
                                <button className="flex items-center justify-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer">
                                    <SortIcon />
                                    Sort by
                                    <ChevronDownNoOutline fill="#525866" width='8' height='8' />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    {products.length > 0 ? (
                        <>
                            <ProductTable onProductClick={handleProductClick} />

                            {/* Pagination - Visual Placeholder */}
                            <div className="flex justify-center mt-6">
                                <div className="flex gap-2">
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50">{'<'}</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#F6F8FA] text-[#0A0D14] font-medium">1</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50">2</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50">3</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50">4</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50">5</button>
                                    <span className="w-8 h-8 flex items-center justify-center text-[#525866]">...</span>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50">9</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50">{'>'}</button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20">
                            <EmptyInventory />
                            <h3 className="text-[#0A0D14] text-base font-medium mt-6 mb-2">No product has been added yet</h3>
                            <p className="text-[#525866] text-sm">
                                To add a new product <button onClick={() => router.push('/inventory/create')} className="text-[#365903] underline font-medium cursor-pointer">Click here</button>
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Product Details Sidepanel */}
            <ProductDetailsSidepanel
                isOpen={showProductDetails}
                onClose={() => setShowProductDetails(false)}
                product={selectedProduct}
            />
        </div>
    );
}
