'use client';

import DashboardIcon from '@/components/SVG/dashboard';
import FootiesTextIcon from '@/components/SVG/footiesText';
import FootiesPrintIcon from '@/components/SVG/footPrintIcon';
import InventoryIcon from '@/components/SVG/inventoryIcon';
import OrdersIcon from '@/components/SVG/ordersIcon';
import WalletIcon from '@/components/SVG/walletIcon';
import CustomersIcon from '@/components/SVG/customersIcon';
import AnalyticsIcon from '@/components/SVG/analyticsIcon';
import SettingsIcon from '@/components/SVG/settingsIcon';
import SupportIcon from '@/components/SVG/supportIcon';
import React, { useState } from 'react';
import { useRouter } from "next/navigation";

import SidebarVerificationCard from '@/components/Dashboard/SidebarVerificationCard';

interface DashboardLayoutProps {
    children: React.ReactNode;
    isVerified?: boolean; // Optional prop, defaults to true if not provided to avoid breaking other pages
}

export default function DashboardLayout({ children, isVerified = true }: DashboardLayoutProps) {
    const router = useRouter(); // existing
    const [activeItem, setActiveItem] = useState('dashboard');

    const navItems = [
        { name: 'Dashboard', id: 'dashboard', icon: DashboardIcon, path: '/dashboard' },
        { name: 'Inventory', id: 'inventory', icon: InventoryIcon, path: '/inventory' },
        { name: 'Orders', id: 'orders', icon: OrdersIcon, path: '/orders' },
        { name: 'Wallet', id: 'wallets', icon: WalletIcon, path: '/wallets' },
        { name: 'Customers', id: 'customers', icon: CustomersIcon, path: '/customers' },
    ];

    return (
        <div className="flex h-screen bg-[#F6F8FA]">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex w-64 bg-[#F6F8FA] pt-8 px-5 flex-col h-full">
                <div className="flex items-center gap-2 px-2">
                    <FootiesPrintIcon />
                    <FootiesTextIcon />
                </div>
                <nav className="mt-[50px] flex-1 space-y-2">
                    {navItems.map((item) => (
                        <div key={item.id} onClick={() => { router.push(item.path); setActiveItem(item.id); }}
                            className={`cursor-pointer flex items-center gap-2 py-2 px-4 rounded-xl transition-colors ${activeItem === item.id ? 'bg-[#FFFFFF] text-[#525866] shadow-sm' : 'text-[#525866] hover:bg-[#FFFFFF] hover:text-[#525866]'}`}>
                            <item.icon fill={activeItem === item.id ? '#525866' : '#525866'} />
                            {item.name}
                        </div>
                    ))}
                    <div>
                        <div onClick={() => { router.push('/analytics'); setActiveItem('analytics'); }} className={`cursor-pointer flex items-center gap-2 py-2 px-4 rounded-xl transition-colors ${activeItem === 'analytics' ? 'bg-[#FFFFFF] text-[#525866] shadow-sm' : 'text-[#525866] hover:bg-[#FFFFFF] hover:text-[#525866]'}`}>
                            <AnalyticsIcon fill={activeItem === 'analytics' ? '#525866' : '#525866'} />
                            Analytics
                        </div>
                    </div>
                </nav>
                <nav className="mb-5 space-y-2">
                    {!isVerified && <SidebarVerificationCard />}
                    <div>
                        <div onClick={() => router.push('/settings')} className="cursor-pointer flex items-center gap-2 py-2 px-4 text-[#525866] hover:bg-[#FFFFFF] hover:text-[#525866] rounded-xl transition-colors">
                            <SettingsIcon />
                            Settings
                        </div>
                    </div>
                    <div>
                        <div onClick={() => router.push('/support')} className="cursor-pointer flex items-center gap-2 py-2 px-4 text-[#525866] hover:bg-[#FFFFFF] hover:text-[#525866] rounded-xl transition-colors">
                            <SupportIcon />
                            Support
                        </div>
                    </div>
                </nav>
            </aside>

            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Mobile Header with Logo */}
                <div className="md:hidden bg-[#F6F8FA] px-6 py-4 flex items-center gap-2 border-b border-[#E2E4E9] shrink-0">
                    <FootiesPrintIcon />
                    <FootiesTextIcon />
                </div>

                {/* Main Content */}
                <main className="flex-1 overflow-auto px-4 py-4 pb-24 md:pb-4">
                    {children}
                </main>
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E2E4E9] px-4 py-2 z-50">
                <div className="flex justify-between items-center">
                    {navItems.map((item) => (
                        <div key={item.id} onClick={() => { router.push(item.path); setActiveItem(item.id); }}
                            className="flex flex-col items-center justify-center gap-1 p-2">
                            <item.icon fill={activeItem === item.id ? '#0A0D14' : '#525866'} />
                            {/* Optional: Show label on mobile or keep it icon-only for cleaner look. keeping icon-only for now or very small text. */}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
