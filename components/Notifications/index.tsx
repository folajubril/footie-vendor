'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import SearchIcon from '../SVG/searchIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';

interface VendorNotification {
    id: number;
    title: string;
    message: string;
    time: string;
    read: boolean;
    type: 'order' | 'payout' | 'stock' | 'system' | 'review';
    icon: string;
}

const initialNotifications: VendorNotification[] = [
    { id: 1, title: 'New Order Received', message: 'Order #ORD-84523 for Eco-Friendly Sneakers × 2 has been placed by Linda Okeke.', time: '15 min ago', read: false, type: 'order', icon: '📦' },
    { id: 2, title: 'New Order Received', message: 'Order #ORD-84522 for Executive Oxfords × 1 has been placed by Fisayo Bakare.', time: '1 hour ago', read: false, type: 'order', icon: '📦' },
    { id: 3, title: 'Payout Processed', message: 'Your withdrawal of ₦285,000 has been credited to your GTBank account.', time: '3 hours ago', read: false, type: 'payout', icon: '💳' },
    { id: 4, title: 'Low Stock Alert', message: 'Classic Leather Boots (Brown, EU 42) is running low with only 3 units left.', time: '5 hours ago', read: true, type: 'stock', icon: '⚠️' },
    { id: 5, title: 'New Review', message: 'Chidinma Eze left a 5-star review on Executive Oxfords: "Absolutely stunning quality!"', time: '1 day ago', read: true, type: 'review', icon: '⭐' },
    { id: 6, title: 'Order Delivered', message: 'Order #ORD-83790 for Chelsea Boot has been successfully delivered.', time: '1 day ago', read: true, type: 'order', icon: '✅' },
    { id: 7, title: 'Weekly Report Ready', message: 'Your weekly performance report is ready. Revenue up 12% this week!', time: '2 days ago', read: true, type: 'system', icon: '📊' },
    { id: 8, title: 'Payout Processed', message: 'Your automatic weekly settlement of ₦430,000 has been processed.', time: '3 days ago', read: true, type: 'payout', icon: '💳' },
    { id: 9, title: 'New Review', message: 'Samuel Adeyemi rated Chelsea Boot 4 stars.', time: '4 days ago', read: true, type: 'review', icon: '⭐' },
    { id: 10, title: 'Store Verification Approved', message: 'Your store documents have been verified. You now have a verified badge!', time: '1 week ago', read: true, type: 'system', icon: '🎉' },
];

type FilterTab = 'all' | 'order' | 'payout' | 'stock' | 'review' | 'system';

export default function Notifications() {
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [notifications, setNotifications] = useState<VendorNotification[]>(initialNotifications);
    const [activeTab, setActiveTab] = useState<FilterTab>('all');

    const unreadCount = notifications.filter(n => !n.read).length;
    const filtered = activeTab === 'all' ? notifications : notifications.filter(n => n.type === activeTab);

    const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    const markAsRead = (id: number) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

    const tabs: { key: FilterTab; label: string }[] = [
        { key: 'all', label: 'All' },
        { key: 'order', label: 'Orders' },
        { key: 'payout', label: 'Payouts' },
        { key: 'stock', label: 'Stock' },
        { key: 'review', label: 'Reviews' },
        { key: 'system', label: 'System' },
    ];

    return (
        <div className="min-h-screen bg-[#F6F8FA]">
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-[16px] font-medium text-[#0A0D14]">Notifications</h1>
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
                {/* Title */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                        <h2 className="text-[#0A0D14] text-lg font-semibold">Notifications</h2>
                        {unreadCount > 0 && <span className="bg-[#7ACE00] text-white text-xs font-medium px-2 py-0.5 rounded-full">{unreadCount} new</span>}
                    </div>
                    {unreadCount > 0 && (
                        <button onClick={markAllRead} className="text-[#365903] text-sm font-medium cursor-pointer hover:underline">Mark all as read</button>
                    )}
                </div>

                {/* Tabs */}
                <div className="flex gap-1 bg-[#F6F8FA] p-1 rounded-xl mb-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {tabs.map(tab => (
                        <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${activeTab === tab.key ? 'bg-white text-[#0A0D14] shadow-sm' : 'text-[#525866]'}`}>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* List */}
                {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-16 h-16 bg-[#F6F8FA] rounded-full flex items-center justify-center mb-4 text-2xl">🔔</div>
                        <h3 className="text-[#0A0D14] text-base font-medium mb-1">No notifications</h3>
                        <p className="text-[#525866] text-sm">You&apos;re all caught up!</p>
                    </div>
                ) : (
                    <div className="border border-[#E2E4E9] rounded-2xl overflow-hidden">
                        {filtered.map((notif, i) => (
                            <div key={notif.id} onClick={() => markAsRead(notif.id)}
                                className={`flex items-start gap-4 px-5 py-4 cursor-pointer transition-colors hover:bg-[#F9FAFB] ${i < filtered.length - 1 ? 'border-b border-[#F0F2F5]' : ''} ${!notif.read ? 'bg-[#FAFFF5]' : ''}`}>
                                <div className="w-10 h-10 bg-[#F6F8FA] rounded-xl flex items-center justify-center text-lg shrink-0">{notif.icon}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <p className={`text-sm ${!notif.read ? 'text-[#0A0D14] font-semibold' : 'text-[#0A0D14] font-medium'}`}>{notif.title}</p>
                                        {!notif.read && <div className="w-2 h-2 bg-[#7ACE00] rounded-full mt-1.5 shrink-0" />}
                                    </div>
                                    <p className="text-[#525866] text-sm mt-0.5">{notif.message}</p>
                                    <p className="text-[#868C98] text-xs mt-1">{notif.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
