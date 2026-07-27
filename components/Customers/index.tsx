'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import SearchIcon from '../SVG/searchIcon';
import FilterIcon from '../SVG/FilterIcon';
import SortIcon from '../SVG/SortIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import CustomersIcon from '../SVG/customersIcon';
import ExportIcon from '../SVG/exportIcon';

interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    totalOrders: number;
    totalSpent: string;
    rawSpent: number;
    lastOrder: string;
    joinDate: string;
    status: 'Active' | 'Inactive';
}

const mockCustomers: Customer[] = [
    { id: 'CUS-001', name: 'Linda Okeke', email: 'linda.o@gmail.com', phone: '+234 801 234 5678', totalOrders: 8, totalSpent: '₦216,000', rawSpent: 216000, lastOrder: '25 May, 2026', joinDate: 'Jan 2025', status: 'Active' },
    { id: 'CUS-002', name: 'Fisayo Bakare', email: 'fisayo.b@gmail.com', phone: '+234 802 345 6789', totalOrders: 5, totalSpent: '₦162,000', rawSpent: 162000, lastOrder: '24 May, 2026', joinDate: 'Mar 2025', status: 'Active' },
    { id: 'CUS-003', name: 'Chidinma Eze', email: 'chi.eze@yahoo.com', phone: '+234 803 456 7890', totalOrders: 3, totalSpent: '₦99,000', rawSpent: 99000, lastOrder: '24 May, 2026', joinDate: 'Apr 2025', status: 'Active' },
    { id: 'CUS-004', name: 'Oluwaseun Adebayo', email: 'seun.a@gmail.com', phone: '+234 804 567 8901', totalOrders: 12, totalSpent: '₦456,000', rawSpent: 456000, lastOrder: '23 May, 2026', joinDate: 'Dec 2024', status: 'Active' },
    { id: 'CUS-005', name: 'Toluwa Bamidele', email: 'tolu.bami@gmail.com', phone: '+234 805 678 9012', totalOrders: 2, totalSpent: '₦50,000', rawSpent: 50000, lastOrder: '23 May, 2026', joinDate: 'May 2025', status: 'Active' },
    { id: 'CUS-006', name: 'Emeka Ibe', email: 'emeka.ibe@gmail.com', phone: '+234 806 789 0123', totalOrders: 6, totalSpent: '₦117,000', rawSpent: 117000, lastOrder: '22 May, 2026', joinDate: 'Feb 2025', status: 'Active' },
    { id: 'CUS-007', name: 'Kehinde Ogunleye', email: 'kenny.o@gmail.com', phone: '+234 807 890 1234', totalOrders: 1, totalSpent: '₦36,000', rawSpent: 36000, lastOrder: '21 May, 2026', joinDate: 'May 2025', status: 'Active' },
    { id: 'CUS-008', name: 'Samuel Adeyemi', email: 'sam.adeyemi@gmail.com', phone: '+234 808 901 2345', totalOrders: 4, totalSpent: '₦270,000', rawSpent: 270000, lastOrder: '20 May, 2026', joinDate: 'Jan 2025', status: 'Active' },
    { id: 'CUS-009', name: 'Ngozi Chukwu', email: 'ngozi.c@gmail.com', phone: '+234 809 012 3456', totalOrders: 7, totalSpent: '₦189,000', rawSpent: 189000, lastOrder: '19 May, 2026', joinDate: 'Nov 2024', status: 'Active' },
    { id: 'CUS-010', name: 'Aisha Mohammed', email: 'aisha.m@gmail.com', phone: '+234 810 123 4567', totalOrders: 2, totalSpent: '₦31,000', rawSpent: 31000, lastOrder: '18 May, 2026', joinDate: 'Apr 2025', status: 'Inactive' },
];

export default function Customers() {
    const router = useRouter();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const filteredCustomers = useMemo(() => {
        if (!searchQuery) return mockCustomers;
        const q = searchQuery.toLowerCase();
        return mockCustomers.filter(c =>
            c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.id.toLowerCase().includes(q)
        );
    }, [searchQuery]);

    const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
    const paginatedCustomers = filteredCustomers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="min-h-screen bg-[#F6F8FA]">
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-[16px] font-medium text-[#0A0D14]">Customers</h1>
                    <div className="hidden md:block flex-1 max-w-md mx-8">
                        <div className="relative">
                            <input type="text" placeholder="Search..." className="w-full lg:w-[320px] h-9 pl-10 pr-4 py-2 bg-[#F6F8FA] rounded-xl text-sm focus:outline-none" />
                            <div className="absolute left-3 top-1/2 -translate-y-1/2"><SearchIcon /></div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-[#F6F8FA] rounded-lg cursor-pointer"><NotificationIcon /></button>
                        <div className="relative gap-3 flex items-center">
                            <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-3 p-2 hover:bg-[#F6F8FA] rounded-lg cursor-pointer">
                                <Image src={UserImage} alt="User Icon" width={32} height={32} className='rounded-[12px]' />
                                <span className="text-sm font-medium text-[#0A0D14]">Ayodele Owoetoni</span>
                                <ChevronDownNoOutline width='12' height='8' fill="#525866" />
                            </button>
                            {showProfileMenu && (
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-[#E2E4E9] rounded-lg shadow-lg py-2 z-10">
                                    <a href="/settings" className="block px-4 py-2 text-sm text-[#525866] hover:bg-[#F6F8FA]">Settings</a>
                                    <a href="/logout" className="block px-4 py-2 text-sm text-[#525866] hover:bg-[#F6F8FA]">Logout</a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            <div className="bg-white border-[#E2E4E9] border-t p-5 shadow-[0_2px_4px_0_#1B1C1D0A] min-h-[600px]">
                {/* Title + Stats */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div className="flex items-center gap-2">
                        <CustomersIcon />
                        <h2 className="text-[#0A0D14] text-lg font-semibold">Customers</h2>
                        <div className="bg-[#F6F8FA] text-[#525866] text-xs font-medium px-2.5 py-1 rounded-full">{filteredCustomers.length}</div>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center justify-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer">
                            <ExportIcon /> Export
                        </button>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="border border-[#E2E4E9] rounded-xl p-4"><p className="text-[#868C98] text-xs font-medium">Total Customers</p><p className="text-[#0A0D14] text-xl font-bold mt-1">{mockCustomers.length}</p></div>
                    <div className="border border-[#E2E4E9] rounded-xl p-4"><p className="text-[#868C98] text-xs font-medium">Active</p><p className="text-[#0A0D14] text-xl font-bold mt-1">{mockCustomers.filter(c => c.status === 'Active').length}</p></div>
                    <div className="border border-[#E2E4E9] rounded-xl p-4"><p className="text-[#868C98] text-xs font-medium">Total Revenue</p><p className="text-[#0A0D14] text-xl font-bold mt-1">₦1.63M</p></div>
                    <div className="border border-[#E2E4E9] rounded-xl p-4"><p className="text-[#868C98] text-xs font-medium">Avg. Order Value</p><p className="text-[#0A0D14] text-xl font-bold mt-1">₦32,520</p></div>
                </div>

                {/* Search + Filter */}
                <div className="flex flex-col md:flex-row justify-between gap-3 mb-6">
                    <div className="relative w-full md:max-w-md">
                        <input type="text" placeholder="Search by name, email, or ID..." value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                            className="w-full h-10 pl-10 pr-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]" />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2"><SearchIcon width="16" height="16" /></div>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center justify-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer"><FilterIcon /> Filter</button>
                        <button className="flex items-center justify-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer"><SortIcon /> Sort by <ChevronDownNoOutline fill="#525866" width='8' height='8' /></button>
                    </div>
                </div>

                {/* Table */}
                {paginatedCustomers.length > 0 ? (
                    <>
                        <div className="w-full overflow-x-auto">
                            <table className="w-full min-w-[900px]">
                                <thead>
                                    <tr className="bg-[#F8F9FB] border-y border-[#E2E4E9]">
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Customer</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Phone</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Orders</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Total Spent</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Last Order</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Joined</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedCustomers.map((customer) => (
                                        <tr key={customer.id} className="border-b border-[#F0F2F5] hover:bg-[#F9FAFB] cursor-pointer transition-colors">
                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-[#F6F8FA] rounded-full flex items-center justify-center text-xs font-medium text-[#525866]">
                                                        {customer.name.split(' ').map(w => w[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <p className="text-[#0A0D14] text-sm font-medium">{customer.name}</p>
                                                        <p className="text-[#868C98] text-xs">{customer.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 text-[#525866] text-sm">{customer.phone}</td>
                                            <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{customer.totalOrders}</td>
                                            <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{customer.totalSpent}</td>
                                            <td className="py-4 px-4 text-[#525866] text-sm">{customer.lastOrder}</td>
                                            <td className="py-4 px-4 text-[#525866] text-sm">{customer.joinDate}</td>
                                            <td className="py-4 px-4">
                                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${customer.status === 'Active' ? 'bg-[#EAFAE4] text-[#5F9E10]' : 'bg-[#F6F8FA] text-[#868C98]'}`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${customer.status === 'Active' ? 'bg-[#5F9E10]' : 'bg-[#868C98]'}`}></div>
                                                    {customer.status}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {totalPages > 1 && (
                            <div className="flex justify-between items-center mt-6">
                                <p className="text-[#525866] text-sm">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredCustomers.length)} of {filteredCustomers.length}</p>
                                <div className="flex gap-2">
                                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50 disabled:opacity-40">{'<'}</button>
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                        <button key={page} onClick={() => setCurrentPage(page)} className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium ${page === currentPage ? 'bg-[#365903] text-white' : 'border border-[#E2E4E9] text-[#525866] hover:bg-gray-50'}`}>{page}</button>
                                    ))}
                                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2E4E9] text-[#525866] hover:bg-gray-50 disabled:opacity-40">{'>'}</button>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20">
                        <CustomersIcon />
                        <h3 className="text-[#0A0D14] text-base font-medium mt-6 mb-2">{searchQuery ? 'No customers match your search' : 'No customers yet'}</h3>
                        <p className="text-[#525866] text-sm">{searchQuery ? 'Try adjusting your search' : 'Customers will appear here once they place orders'}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
