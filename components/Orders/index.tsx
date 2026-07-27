'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import Button from '../General/Button';
import SearchIcon from '../SVG/searchIcon';
import FilterIcon from '../SVG/FilterIcon';
import SortIcon from '../SVG/SortIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import OrdersIcon from '../SVG/ordersIcon';
import ExportIcon from '../SVG/exportIcon';
import EmptyOrders from '../SVG/EmptyOrders';

type OrderStatus = 'All' | 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returns';

interface Order {
    id: string;
    date: string;
    customer: string;
    email: string;
    product: string;
    quantity: number;
    amount: string;
    delivery: string;
    status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';
    paymentStatus: 'Paid' | 'Pending' | 'Refunded';
}

const statusStyles: Record<string, string> = {
    Pending: 'bg-[#FFF8EB] text-[#E5A000]',
    Processing: 'bg-[#FFF2E5] text-[#FD5F08]',
    Shipped: 'bg-[#E8F4FE] text-[#2B7FD4]',
    Delivered: 'bg-[#EAFAE4] text-[#5F9E10]',
    Cancelled: 'bg-[#FFE5E5] text-[#D82C2C]',
    Returned: 'bg-[#F3F0FF] text-[#7C5CFC]',
};

const statusDotStyles: Record<string, string> = {
    Pending: 'bg-[#E5A000]',
    Processing: 'bg-[#FD5F08]',
    Shipped: 'bg-[#2B7FD4]',
    Delivered: 'bg-[#5F9E10]',
    Cancelled: 'bg-[#D82C2C]',
    Returned: 'bg-[#7C5CFC]',
};

const paymentStatusStyles: Record<string, string> = {
    Paid: 'bg-[#EAFAE4] text-[#5F9E10]',
    Pending: 'bg-[#FFF8EB] text-[#E5A000]',
    Refunded: 'bg-[#F3F0FF] text-[#7C5CFC]',
};

const mockOrders: Order[] = [
    { id: '#ORD-8571', date: '25 May, 2026', customer: 'Linda Okeke', email: 'linda.o@gmail.com', product: 'Chelsea Boot', quantity: 1, amount: '₦27,000', delivery: 'Pickup', status: 'Pending', paymentStatus: 'Paid' },
    { id: '#ORD-8572', date: '24 May, 2026', customer: 'Fisayo Bakare', email: 'fisayo.b@gmail.com', product: 'Tundra Work Boots', quantity: 2, amount: '₦54,000', delivery: 'Door Delivery', status: 'Processing', paymentStatus: 'Paid' },
    { id: '#ORD-8573', date: '24 May, 2026', customer: 'Chidinma Eze', email: 'chi.eze@yahoo.com', product: 'Starlight Stilettos', quantity: 1, amount: '₦33,000', delivery: 'Door Delivery', status: 'Shipped', paymentStatus: 'Paid' },
    { id: '#ORD-8574', date: '23 May, 2026', customer: 'Oluwaseun Adebayo', email: 'seun.a@gmail.com', product: 'Executive Oxfords', quantity: 1, amount: '₦38,000', delivery: 'Door Delivery', status: 'Delivered', paymentStatus: 'Paid' },
    { id: '#ORD-8575', date: '23 May, 2026', customer: 'Toluwa Bamidele', email: 'tolu.bami@gmail.com', product: 'Coastal Flip-Flops', quantity: 4, amount: '₦50,000', delivery: 'Door Delivery', status: 'Cancelled', paymentStatus: 'Refunded' },
    { id: '#ORD-8576', date: '22 May, 2026', customer: 'Emeka Ibe', email: 'emeka.ibe@gmail.com', product: 'Urban Trail Sneakers', quantity: 1, amount: '₦19,500', delivery: 'Pickup', status: 'Delivered', paymentStatus: 'Paid' },
    { id: '#ORD-8577', date: '21 May, 2026', customer: 'Kehinde Ogunleye', email: 'kenny.o@gmail.com', product: 'Apex Trail Runners', quantity: 1, amount: '₦36,000', delivery: 'Pickup', status: 'Processing', paymentStatus: 'Paid' },
    { id: '#ORD-8578', date: '20 May, 2026', customer: 'Samuel Adeyemi', email: 'sam.adeyemi@gmail.com', product: 'Classic Leather Boots', quantity: 3, amount: '₦135,000', delivery: 'Door Delivery', status: 'Shipped', paymentStatus: 'Paid' },
    { id: '#ORD-8579', date: '19 May, 2026', customer: 'Ngozi Chukwu', email: 'ngozi.c@gmail.com', product: 'Momentum Cross-Trainers', quantity: 1, amount: '₦27,000', delivery: 'Pickup', status: 'Delivered', paymentStatus: 'Paid' },
    { id: '#ORD-8580', date: '18 May, 2026', customer: 'Aisha Mohammed', email: 'aisha.m@gmail.com', product: 'Sustainable Running Shoes', quantity: 2, amount: '₦31,000', delivery: 'Door Delivery', status: 'Returned', paymentStatus: 'Refunded' },
    { id: '#ORD-8581', date: '17 May, 2026', customer: 'Chidi Nwosu', email: 'chidi.n@gmail.com', product: 'Chelsea Boot', quantity: 1, amount: '₦27,000', delivery: 'Pickup', status: 'Pending', paymentStatus: 'Pending' },
    { id: '#ORD-8582', date: '16 May, 2026', customer: 'Fatimah Lawal', email: 'fatimah.l@gmail.com', product: 'Recycled Material Sandals', quantity: 2, amount: '₦16,400', delivery: 'Door Delivery', status: 'Delivered', paymentStatus: 'Paid' },
];

const tabs: { label: string; value: OrderStatus }[] = [
    { label: 'All', value: 'All' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Processing', value: 'Processing' },
    { label: 'Shipped', value: 'Shipped' },
    { label: 'Delivered', value: 'Delivered' },
    { label: 'Cancelled', value: 'Cancelled' },
    { label: 'Returns', value: 'Returns' },
];

export default function Orders() {
    const router = useRouter();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [activeTab, setActiveTab] = useState<OrderStatus>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const filteredOrders = useMemo(() => {
        let filtered = mockOrders;

        // Filter by tab
        if (activeTab !== 'All') {
            if (activeTab === 'Returns') {
                filtered = filtered.filter(o => o.status === 'Returned');
            } else {
                filtered = filtered.filter(o => o.status === activeTab);
            }
        }

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(o =>
                o.id.toLowerCase().includes(query) ||
                o.customer.toLowerCase().includes(query) ||
                o.product.toLowerCase().includes(query)
            );
        }

        return filtered;
    }, [activeTab, searchQuery]);

    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const paginatedOrders = filteredOrders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const getTabCount = (tab: OrderStatus) => {
        if (tab === 'All') return mockOrders.length;
        if (tab === 'Returns') return mockOrders.filter(o => o.status === 'Returned').length;
        return mockOrders.filter(o => o.status === tab).length;
    };

    return (
        <div className="min-h-screen bg-[#F6F8FA]">
            {/* Header */}
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-[16px] font-medium text-[#0A0D14]">Orders</h1>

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

            {/* Content */}
            <div className="bg-white border-[#E2E4E9] border-t p-5 shadow-[0_2px_4px_0_#1B1C1D0A] min-h-[600px]">
                {/* Title + Export */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div className="flex items-center gap-2">
                        <OrdersIcon />
                        <h2 className="text-[#0A0D14] text-lg font-semibold">Orders</h2>
                        <div className="bg-[#F6F8FA] text-[#525866] text-xs font-medium px-2.5 py-1 rounded-full">
                            {filteredOrders.length}
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center justify-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer">
                            <ExportIcon />
                            Export
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex flex-col gap-4 mb-6">
                    <div className="flex gap-1 bg-[#F6F8FA] p-1 rounded-xl w-fit overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {tabs.map((tab) => (
                            <button
                                key={tab.value}
                                onClick={() => { setActiveTab(tab.value); setCurrentPage(1); }}
                                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${activeTab === tab.value ? 'bg-white text-[#0A0D14] shadow-sm' : 'text-[#525866] hover:bg-gray-200/50'}`}
                            >
                                {tab.label}
                                <span className="ml-1 text-xs opacity-60">({getTabCount(tab.value)})</span>
                            </button>
                        ))}
                    </div>

                    {/* Search + Filter + Sort */}
                    <div className="flex flex-col md:flex-row justify-between gap-3">
                        <div className="relative w-full md:max-w-md">
                            <input
                                type="text"
                                placeholder="Search by order ID, customer, or product..."
                                value={searchQuery}
                                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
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

                {/* Table */}
                {paginatedOrders.length > 0 ? (
                    <>
                        <div className="w-full overflow-x-auto">
                            <table className="w-full min-w-[1000px]">
                                <thead>
                                    <tr className="bg-[#F8F9FB] border-y border-[#E2E4E9]">
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Order ID</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Date</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Customer</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Product / Qty</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Amount</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Delivery</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Payment</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedOrders.map((order) => (
                                        <tr
                                            key={order.id}
                                            onClick={() => router.push(`/orders/${order.id.replace('#', '')}`)}
                                            className="border-b border-[#F0F2F5] hover:bg-[#F9FAFB] cursor-pointer transition-colors"
                                        >
                                            <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{order.id}</td>
                                            <td className="py-4 px-4 text-[#525866] text-sm">{order.date}</td>
                                            <td className="py-4 px-4">
                                                <div>
                                                    <p className="text-[#0A0D14] text-sm font-medium">{order.customer}</p>
                                                    <p className="text-[#868C98] text-xs">{order.email}</p>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 text-[#525866] text-sm">{order.product} ({order.quantity})</td>
                                            <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{order.amount}</td>
                                            <td className="py-4 px-4 text-[#525866] text-sm">{order.delivery}</td>
                                            <td className="py-4 px-4">
                                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${paymentStatusStyles[order.paymentStatus]}`}>
                                                    {order.paymentStatus}
                                                </div>
                                            </td>
                                            <td className="py-4 px-4">
                                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[order.status]}`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${statusDotStyles[order.status]}`}></div>
                                                    {order.status}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex justify-between items-center mt-6">
                                <p className="text-[#525866] text-sm">
                                    Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of {filteredOrders.length} orders
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50 disabled:opacity-40"
                                    >{'<'}</button>
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium ${page === currentPage ? 'bg-[#365903] text-white' : 'border border-[#E2E4E9] text-[#525866] hover:bg-gray-50'}`}
                                        >{page}</button>
                                    ))}
                                    <button
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50 disabled:opacity-40"
                                    >{'>'}</button>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20">
                        <EmptyOrders />
                        <h3 className="text-[#0A0D14] text-base font-medium mt-6 mb-2">
                            {searchQuery ? 'No orders match your search' : 'No orders yet'}
                        </h3>
                        <p className="text-[#525866] text-sm">
                            {searchQuery ? 'Try adjusting your search or filters' : 'When customers place orders, they will appear here'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
