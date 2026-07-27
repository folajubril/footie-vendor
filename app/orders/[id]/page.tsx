'use client';

import React, { useState, useMemo } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import DashboardLayout from '@/components/Layouts/DashboardLayout';
import NotificationIcon from '@/components/SVG/activeNotificationBell';
import SearchIcon from '@/components/SVG/searchIcon';
import ChevronDownNoOutline from '@/components/SVG/chevronDownNoOutline';
import Button from '@/components/General/Button';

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

// Mock order detail data
const mockOrderDetails: Record<string, any> = {
    'ORD-8571': {
        id: '#ORD-8571',
        date: '25 May, 2026',
        time: '2:34 PM',
        status: 'Pending',
        paymentStatus: 'Paid',
        paymentMethod: 'Paystack - Card',
        customer: {
            name: 'Linda Okeke',
            email: 'linda.o@gmail.com',
            phone: '+234 806 123 4567',
        },
        shippingAddress: {
            line1: '14 Admiralty Way',
            line2: 'Lekki Phase 1',
            city: 'Lagos',
            state: 'Lagos',
            zip: '100001',
        },
        delivery: 'Pickup',
        items: [
            { name: 'Chelsea Boot', variant: 'Brown / Size 42', quantity: 1, unitPrice: '₦27,000', total: '₦27,000', image: '/image1.png' },
        ],
        subtotal: '₦27,000',
        deliveryFee: '₦0',
        tax: '₦500',
        total: '₦27,500',
        timeline: [
            { status: 'Order Placed', date: '25 May, 2026 — 2:34 PM', completed: true },
            { status: 'Payment Confirmed', date: '25 May, 2026 — 2:35 PM', completed: true },
            { status: 'Processing', date: '', completed: false },
            { status: 'Shipped', date: '', completed: false },
            { status: 'Delivered', date: '', completed: false },
        ],
    },
    'ORD-8572': {
        id: '#ORD-8572',
        date: '24 May, 2026',
        time: '10:15 AM',
        status: 'Processing',
        paymentStatus: 'Paid',
        paymentMethod: 'Paystack - Bank Transfer',
        customer: {
            name: 'Fisayo Bakare',
            email: 'fisayo.b@gmail.com',
            phone: '+234 803 456 7890',
        },
        shippingAddress: {
            line1: '7B Adeola Odeku Street',
            line2: 'Victoria Island',
            city: 'Lagos',
            state: 'Lagos',
            zip: '100211',
        },
        delivery: 'Door Delivery',
        items: [
            { name: 'Tundra Work Boots', variant: 'Black / Size 43', quantity: 2, unitPrice: '₦27,000', total: '₦54,000', image: '/image2.png' },
        ],
        subtotal: '₦54,000',
        deliveryFee: '₦3,500',
        tax: '₦1,000',
        total: '₦58,500',
        timeline: [
            { status: 'Order Placed', date: '24 May, 2026 — 10:15 AM', completed: true },
            { status: 'Payment Confirmed', date: '24 May, 2026 — 10:17 AM', completed: true },
            { status: 'Processing', date: '24 May, 2026 — 11:00 AM', completed: true },
            { status: 'Shipped', date: '', completed: false },
            { status: 'Delivered', date: '', completed: false },
        ],
    },
    'ORD-8573': {
        id: '#ORD-8573',
        date: '24 May, 2026',
        time: '3:45 PM',
        status: 'Shipped',
        paymentStatus: 'Paid',
        paymentMethod: 'Paystack - Card',
        customer: {
            name: 'Chidinma Eze',
            email: 'chi.eze@yahoo.com',
            phone: '+234 812 345 6789',
        },
        shippingAddress: {
            line1: '23 Rumuokwuta Road',
            line2: '',
            city: 'Port Harcourt',
            state: 'Rivers',
            zip: '500001',
        },
        delivery: 'Door Delivery',
        items: [
            { name: 'Starlight Stilettos', variant: 'Silver / Size 38', quantity: 1, unitPrice: '₦33,000', total: '₦33,000', image: '/image3.png' },
        ],
        subtotal: '₦33,000',
        deliveryFee: '₦4,500',
        tax: '₦600',
        total: '₦38,100',
        timeline: [
            { status: 'Order Placed', date: '24 May, 2026 — 3:45 PM', completed: true },
            { status: 'Payment Confirmed', date: '24 May, 2026 — 3:46 PM', completed: true },
            { status: 'Processing', date: '24 May, 2026 — 5:00 PM', completed: true },
            { status: 'Shipped', date: '25 May, 2026 — 9:30 AM', completed: true },
            { status: 'Delivered', date: '', completed: false },
        ],
    },
};

// Fallback for unknown IDs
const fallbackOrder = {
    id: '#ORD-0000',
    date: '25 May, 2026',
    time: '12:00 PM',
    status: 'Delivered',
    paymentStatus: 'Paid',
    paymentMethod: 'Paystack - Card',
    customer: { name: 'John Doe', email: 'john@gmail.com', phone: '+234 800 000 0000' },
    shippingAddress: { line1: '1 Test Street', line2: '', city: 'Lagos', state: 'Lagos', zip: '100001' },
    delivery: 'Pickup',
    items: [
        { name: 'Chelsea Boot', variant: 'Brown / Size 42', quantity: 1, unitPrice: '₦27,000', total: '₦27,000', image: '/image1.png' },
    ],
    subtotal: '₦27,000',
    deliveryFee: '₦0',
    tax: '₦500',
    total: '₦27,500',
    timeline: [
        { status: 'Order Placed', date: '20 May, 2026 — 12:00 PM', completed: true },
        { status: 'Payment Confirmed', date: '20 May, 2026 — 12:01 PM', completed: true },
        { status: 'Processing', date: '20 May, 2026 — 1:00 PM', completed: true },
        { status: 'Shipped', date: '21 May, 2026 — 9:00 AM', completed: true },
        { status: 'Delivered', date: '23 May, 2026 — 2:00 PM', completed: true },
    ],
};

export default function OrderDetailPage() {
    const router = useRouter();
    const params = useParams();
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const orderId = params.id as string;
    const order = mockOrderDetails[orderId] || { ...fallbackOrder, id: `#${orderId}` };

    const getNextAction = () => {
        switch (order.status) {
            case 'Pending': return { label: 'Accept Order', nextStatus: 'Processing' };
            case 'Processing': return { label: 'Mark as Shipped', nextStatus: 'Shipped' };
            case 'Shipped': return { label: 'Mark as Delivered', nextStatus: 'Delivered' };
            default: return null;
        }
    };

    const nextAction = getNextAction();

    return (
        <DashboardLayout>
            <div className="min-h-screen bg-[#F6F8FA]">
                {/* Header */}
                <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <button onClick={() => router.push('/orders')} className="h-8 w-8 flex items-center justify-center rounded-lg bg-[#F6F8FA] hover:bg-[#E2E4E9] cursor-pointer transition-colors">
                                <div className="rotate-90"><ChevronDownNoOutline fill="#525866" /></div>
                            </button>
                            <h1 className="text-[16px] font-medium text-[#0A0D14]">Order {order.id}</h1>
                            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[order.status]}`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${statusDotStyles[order.status]}`}></div>
                                {order.status}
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
                                    <span className="text-sm font-medium text-[#0A0D14] hidden lg:block">Ayodele Owoetoni</span>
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

                {/* Content Grid */}
                <div className="bg-white border-t border-[#E2E4E9] p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column: Order Items + Summary */}
                        <div className="lg:col-span-2 flex flex-col gap-6">
                            {/* Order Items */}
                            <div className="border border-[#E2E4E9] rounded-2xl p-5">
                                <h3 className="text-[#0A0D14] text-[16px] font-semibold mb-4">Order Items</h3>
                                <div className="flex flex-col gap-4">
                                    {order.items.map((item: any, i: number) => (
                                        <div key={i} className="flex items-center gap-4 p-3 bg-[#F9FAFB] rounded-xl">
                                            <img src={item.image} alt={item.name} className="w-[64px] h-[64px] rounded-[10px] object-cover" />
                                            <div className="flex-1">
                                                <p className="text-[#0A0D14] text-sm font-medium">{item.name}</p>
                                                <p className="text-[#868C98] text-xs mt-0.5">{item.variant}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[#525866] text-xs">Qty: {item.quantity}</p>
                                                <p className="text-[#0A0D14] text-sm font-medium">{item.total}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Price Breakdown */}
                                <div className="mt-5 pt-4 border-t border-[#E2E4E9]">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-[#525866]">Subtotal</span>
                                        <span className="text-[#0A0D14]">{order.subtotal}</span>
                                    </div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-[#525866]">Delivery Fee</span>
                                        <span className="text-[#0A0D14]">{order.deliveryFee}</span>
                                    </div>
                                    <div className="flex justify-between text-sm mb-3">
                                        <span className="text-[#525866]">Tax</span>
                                        <span className="text-[#0A0D14]">{order.tax}</span>
                                    </div>
                                    <div className="flex justify-between text-base font-semibold border-t border-[#E2E4E9] pt-3">
                                        <span className="text-[#0A0D14]">Total</span>
                                        <span className="text-[#0A0D14]">{order.total}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Order Timeline */}
                            <div className="border border-[#E2E4E9] rounded-2xl p-5">
                                <h3 className="text-[#0A0D14] text-[16px] font-semibold mb-4">Order Timeline</h3>
                                <div className="flex flex-col gap-0">
                                    {order.timeline.map((step: any, i: number) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <div className="flex flex-col items-center">
                                                <div className={`w-3 h-3 rounded-full mt-1 ${step.completed ? 'bg-[#365903]' : 'bg-[#E2E4E9]'}`}></div>
                                                {i < order.timeline.length - 1 && (
                                                    <div className={`w-0.5 h-8 ${step.completed ? 'bg-[#365903]' : 'bg-[#E2E4E9]'}`}></div>
                                                )}
                                            </div>
                                            <div className="pb-4">
                                                <p className={`text-sm font-medium ${step.completed ? 'text-[#0A0D14]' : 'text-[#868C98]'}`}>
                                                    {step.status}
                                                </p>
                                                {step.date && <p className="text-[#868C98] text-xs mt-0.5">{step.date}</p>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-wrap gap-3">
                                {nextAction && (
                                    <Button variant="primary" className="px-6 cursor-pointer">
                                        {nextAction.label}
                                    </Button>
                                )}
                                {order.status === 'Pending' && (
                                    <Button variant="neutral" className="px-6 cursor-pointer !text-[#D82C2C]">
                                        Cancel Order
                                    </Button>
                                )}
                                <button className="px-4 py-2 border border-[#E2E4E9] rounded-[10px] text-[#525866] text-sm font-medium hover:bg-[#F6F8FA] cursor-pointer transition-colors">
                                    Print Invoice
                                </button>
                            </div>
                        </div>

                        {/* Right Column: Customer + Shipping + Payment */}
                        <div className="flex flex-col gap-6">
                            {/* Customer Info */}
                            <div className="border border-[#E2E4E9] rounded-2xl p-5">
                                <h3 className="text-[#0A0D14] text-[16px] font-semibold mb-4">Customer</h3>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-[#F6F8FA] rounded-full flex items-center justify-center text-[#525866] font-medium text-sm">
                                        {order.customer.name.split(' ').map((n: string) => n[0]).join('')}
                                    </div>
                                    <div>
                                        <p className="text-[#0A0D14] text-sm font-medium">{order.customer.name}</p>
                                        <p className="text-[#868C98] text-xs">{order.customer.email}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#525866]">Phone</span>
                                        <span className="text-[#0A0D14]">{order.customer.phone}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Shipping Info */}
                            <div className="border border-[#E2E4E9] rounded-2xl p-5">
                                <h3 className="text-[#0A0D14] text-[16px] font-semibold mb-4">Shipping Address</h3>
                                <div className="flex flex-col gap-1">
                                    <p className="text-[#0A0D14] text-sm">{order.shippingAddress.line1}</p>
                                    {order.shippingAddress.line2 && <p className="text-[#0A0D14] text-sm">{order.shippingAddress.line2}</p>}
                                    <p className="text-[#525866] text-sm">{order.shippingAddress.city}, {order.shippingAddress.state}</p>
                                    <p className="text-[#525866] text-sm">{order.shippingAddress.zip}</p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-[#E2E4E9]">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#525866]">Delivery Method</span>
                                        <span className="text-[#0A0D14] font-medium">{order.delivery}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Info */}
                            <div className="border border-[#E2E4E9] rounded-2xl p-5">
                                <h3 className="text-[#0A0D14] text-[16px] font-semibold mb-4">Payment</h3>
                                <div className="flex flex-col gap-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#525866]">Method</span>
                                        <span className="text-[#0A0D14]">{order.paymentMethod}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#525866]">Status</span>
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${order.paymentStatus === 'Paid' ? 'bg-[#EAFAE4] text-[#5F9E10]' : order.paymentStatus === 'Refunded' ? 'bg-[#F3F0FF] text-[#7C5CFC]' : 'bg-[#FFF8EB] text-[#E5A000]'}`}>
                                            {order.paymentStatus}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#525866]">Amount</span>
                                        <span className="text-[#0A0D14] font-medium">{order.total}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Order Info */}
                            <div className="border border-[#E2E4E9] rounded-2xl p-5">
                                <h3 className="text-[#0A0D14] text-[16px] font-semibold mb-4">Order Info</h3>
                                <div className="flex flex-col gap-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#525866]">Order ID</span>
                                        <span className="text-[#0A0D14] font-medium">{order.id}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#525866]">Date</span>
                                        <span className="text-[#0A0D14]">{order.date}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#525866]">Time</span>
                                        <span className="text-[#0A0D14]">{order.time}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
