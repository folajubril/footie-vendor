'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import SearchIcon from '../SVG/searchIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import AnalyticsIcon from '../SVG/analyticsIcon';
import ExportIcon from '../SVG/exportIcon';

type TimePeriod = '7d' | '30d' | '90d' | '12m';

const revenueData: Record<TimePeriod, { labels: string[]; values: number[] }> = {
    '7d': { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], values: [45000, 62000, 38000, 71000, 54000, 89000, 67000] },
    '30d': { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], values: [320000, 410000, 285000, 490000] },
    '90d': { labels: ['Month 1', 'Month 2', 'Month 3'], values: [1200000, 980000, 1505000] },
    '12m': { labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'], values: [450000, 520000, 380000, 620000, 710000, 890000, 1200000, 980000, 850000, 1100000, 1350000, 1505000] },
};

const topProducts = [
    { name: 'Executive Oxfords', sold: 145, revenue: '₦5,510,000', image: '/image1.png' },
    { name: 'Eco-Friendly Sneakers', sold: 132, revenue: '₦3,036,000', image: '/image3.png' },
    { name: 'Chelsea Boot', sold: 98, revenue: '₦2,646,000', image: '/image1.png' },
    { name: 'Classic Leather Boots', sold: 76, revenue: '₦3,420,000', image: '/image1.png' },
    { name: 'Trail Blazer Running Shoes', sold: 64, revenue: '₦1,248,000', image: '/image2.png' },
];

const ordersByStatus = [
    { status: 'Delivered', count: 1520, percentage: 68, color: '#5F9E10' },
    { status: 'Processing', count: 342, percentage: 15, color: '#FD5F08' },
    { status: 'Shipped', count: 198, percentage: 9, color: '#2B7FD4' },
    { status: 'Pending', count: 112, percentage: 5, color: '#E5A000' },
    { status: 'Cancelled', count: 67, percentage: 3, color: '#D82C2C' },
];

export default function Analytics() {
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [period, setPeriod] = useState<TimePeriod>('30d');
    const data = revenueData[period];
    const maxVal = Math.max(...data.values);

    const totalRevenue = data.values.reduce((a, b) => a + b, 0);
    const avgOrderValue = Math.round(totalRevenue / (data.values.length * 8));

    return (
        <div className="min-h-screen bg-[#F6F8FA]">
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-[16px] font-medium text-[#0A0D14]">Analytics</h1>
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
                                <Image src={UserImage} alt="User" width={32} height={32} className='rounded-[12px]' />
                                <span className="text-sm font-medium text-[#0A0D14]">Ayodele Owoetoni</span>
                                <ChevronDownNoOutline width='12' height='8' fill="#525866" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="bg-white border-[#E2E4E9] border-t p-5 shadow-[0_2px_4px_0_#1B1C1D0A] min-h-[600px]">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div className="flex items-center gap-2">
                        <AnalyticsIcon />
                        <h2 className="text-[#0A0D14] text-lg font-semibold">Analytics</h2>
                    </div>
                    <div className="flex gap-3">
                        <div className="flex gap-1 bg-[#F6F8FA] p-1 rounded-xl">
                            {([['7d', '7 Days'], ['30d', '30 Days'], ['90d', '90 Days'], ['12m', '12 Months']] as [TimePeriod, string][]).map(([key, label]) => (
                                <button key={key} onClick={() => setPeriod(key)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${period === key ? 'bg-white text-[#0A0D14] shadow-sm' : 'text-[#525866]'}`}>
                                    {label}
                                </button>
                            ))}
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer">
                            <ExportIcon /> Export
                        </button>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="border border-[#E2E4E9] rounded-xl p-4">
                        <p className="text-[#868C98] text-xs font-medium">Total Revenue</p>
                        <p className="text-[#0A0D14] text-xl font-bold mt-1">₦{(totalRevenue / 1000000).toFixed(1)}M</p>
                        <p className="text-[#5F9E10] text-xs mt-1">↑ 12.5% vs last period</p>
                    </div>
                    <div className="border border-[#E2E4E9] rounded-xl p-4">
                        <p className="text-[#868C98] text-xs font-medium">Total Orders</p>
                        <p className="text-[#0A0D14] text-xl font-bold mt-1">2,239</p>
                        <p className="text-[#5F9E10] text-xs mt-1">↑ 8.3% vs last period</p>
                    </div>
                    <div className="border border-[#E2E4E9] rounded-xl p-4">
                        <p className="text-[#868C98] text-xs font-medium">Avg Order Value</p>
                        <p className="text-[#0A0D14] text-xl font-bold mt-1">₦{avgOrderValue.toLocaleString()}</p>
                        <p className="text-[#5F9E10] text-xs mt-1">↑ 3.1% vs last period</p>
                    </div>
                    <div className="border border-[#E2E4E9] rounded-xl p-4">
                        <p className="text-[#868C98] text-xs font-medium">Customers</p>
                        <p className="text-[#0A0D14] text-xl font-bold mt-1">486</p>
                        <p className="text-[#5F9E10] text-xs mt-1">↑ 15.2% vs last period</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Revenue Chart */}
                    <div className="lg:col-span-2 border border-[#E2E4E9] rounded-2xl p-6">
                        <h3 className="text-[#0A0D14] text-base font-semibold mb-6">Revenue Trend</h3>
                        <div className="flex items-end gap-2 h-[200px]">
                            {data.values.map((val, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                    <p className="text-[#868C98] text-[10px]">₦{(val / 1000).toFixed(0)}k</p>
                                    <div
                                        className="w-full rounded-t-lg bg-gradient-to-t from-[#365903] to-[#7ACE00] transition-all duration-500 hover:opacity-80 cursor-pointer"
                                        style={{ height: `${(val / maxVal) * 160}px`, minHeight: '8px' }}
                                    />
                                    <p className="text-[#868C98] text-[10px] mt-1">{data.labels[i]}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Orders by Status */}
                    <div className="border border-[#E2E4E9] rounded-2xl p-6">
                        <h3 className="text-[#0A0D14] text-base font-semibold mb-4">Orders by Status</h3>
                        <div className="flex gap-1 h-3 rounded-full overflow-hidden mb-6">
                            {ordersByStatus.map((s) => (
                                <div key={s.status} style={{ width: `${s.percentage}%`, backgroundColor: s.color }} className="transition-all" />
                            ))}
                        </div>
                        <div className="space-y-3">
                            {ordersByStatus.map((s) => (
                                <div key={s.status} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                                        <p className="text-[#525866] text-sm">{s.status}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <p className="text-[#0A0D14] text-sm font-medium">{s.count.toLocaleString()}</p>
                                        <p className="text-[#868C98] text-xs w-8 text-right">{s.percentage}%</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Top Products */}
                <div className="border border-[#E2E4E9] rounded-2xl p-6">
                    <h3 className="text-[#0A0D14] text-base font-semibold mb-4">Top Selling Products</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-[#E2E4E9]">
                                    <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Product</th>
                                    <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Units Sold</th>
                                    <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topProducts.map((product, i) => (
                                    <tr key={i} className="border-b border-[#F0F2F5] last:border-0">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-3">
                                                <span className="text-[#868C98] text-xs font-medium w-4">{i + 1}</span>
                                                <img src={product.image} alt={product.name} className="w-8 h-8 rounded-lg object-cover" />
                                                <p className="text-[#0A0D14] text-sm font-medium">{product.name}</p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-[#525866] text-sm">{product.sold}</td>
                                        <td className="py-3 px-4 text-[#0A0D14] text-sm font-medium">{product.revenue}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
