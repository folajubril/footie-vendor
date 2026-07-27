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
import React from 'react';
import { useRouter, usePathname } from "next/navigation";

import SidebarVerificationCard from '@/components/Dashboard/SidebarVerificationCard';

interface DashboardLayoutProps {
    children: React.ReactNode;
    isVerified?: boolean; // Optional prop, defaults to true if not provided to avoid breaking other pages
}

export default function DashboardLayout({ children, isVerified = true }: DashboardLayoutProps) {
    const router = useRouter(); // existing
    const pathname = usePathname();
    const activeItem = pathname?.split('/')[1] || 'dashboard';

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
                        <div key={item.id} onClick={() => router.push(item.path)}
                            className={`cursor-pointer flex items-center gap-2 py-2 px-4 rounded-xl transition-colors ${activeItem === item.id ? 'bg-[#FFFFFF] text-[#525866] shadow-sm' : 'text-[#525866] hover:bg-[#FFFFFF] hover:text-[#525866]'}`}>
                            <item.icon fill={activeItem === item.id ? '#525866' : '#525866'} />
                            {item.name}
                        </div>
                    ))}
                    <div>
                        <div onClick={() => router.push('/analytics')} className={`cursor-pointer flex items-center gap-2 py-2 px-4 rounded-xl transition-colors ${activeItem === 'analytics' ? 'bg-[#FFFFFF] text-[#525866] shadow-sm' : 'text-[#525866] hover:bg-[#FFFFFF] hover:text-[#525866]'}`}>
                            <AnalyticsIcon fill={activeItem === 'analytics' ? '#525866' : '#525866'} />
                            Analytics
                        </div>
                    </div>
                </nav>
                <nav className="mb-5 space-y-2">
                    {!isVerified && <SidebarVerificationCard />}
                    <div>
                        <div onClick={() => router.push('/settings')} className={`cursor-pointer flex items-center gap-2 py-2 px-4 rounded-xl transition-colors ${activeItem === 'settings' ? 'bg-[#FFFFFF] text-[#525866] shadow-sm' : 'text-[#525866] hover:bg-[#FFFFFF] hover:text-[#525866]'}`}>
                            <SettingsIcon />
                            Settings
                        </div>
                    </div>
                    <div>
                        <div onClick={() => router.push('/support')} className={`cursor-pointer flex items-center gap-2 py-2 px-4 rounded-xl transition-colors ${activeItem === 'support' ? 'bg-[#FFFFFF] text-[#525866] shadow-sm' : 'text-[#525866] hover:bg-[#FFFFFF] hover:text-[#525866]'}`}>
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
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E2E4E9] px-2 py-1 z-50" style={{ paddingBottom: 'max(4px, env(safe-area-inset-bottom))' }}>
                <div className="flex justify-around items-center">
                    {navItems.map((item) => {
                        const isActive = activeItem === item.id;
                        return (
                            <div key={item.id} onClick={() => router.push(item.path)}
                                className="flex flex-col items-center justify-center gap-0.5 py-1.5 px-2 cursor-pointer transition-colors">
                                <item.icon fill={isActive ? '#0A0D14' : '#868C98'} />
                                <span className={`text-[10px] font-medium ${isActive ? 'text-[#0A0D14]' : 'text-[#868C98]'}`}>
                                    {item.name}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
