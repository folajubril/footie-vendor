'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import SearchIcon from '../SVG/searchIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import SettingsIcon from '../SVG/settingsIcon';
import Button from '../General/Button';

type SettingsTab = 'profile' | 'store' | 'shipping' | 'payment' | 'notifications' | 'security';

const settingsTabs: { label: string; value: SettingsTab; icon: string }[] = [
    { label: 'Profile', value: 'profile', icon: '👤' },
    { label: 'Store', value: 'store', icon: '🏪' },
    { label: 'Shipping', value: 'shipping', icon: '🚚' },
    { label: 'Payment', value: 'payment', icon: '💳' },
    { label: 'Notifications', value: 'notifications', icon: '🔔' },
    { label: 'Security', value: 'security', icon: '🔒' },
];

export default function Settings() {
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
    const [isSaving, setIsSaving] = useState(false);

    // Profile form state
    const [profileForm, setProfileForm] = useState({
        firstName: 'Ayodele',
        lastName: 'Owoetoni',
        email: 'hayor.jose@gmail.com',
        phone: '+234 706 474 8874',
        bio: 'Passionate footwear vendor based in Lagos, Nigeria. Specializing in quality shoes for every occasion.',
    });

    // Store form state
    const [storeForm, setStoreForm] = useState({
        storeName: 'Reliance Shoe Arena',
        storeDescription: 'Your one-stop destination for premium and affordable footwear. We offer a curated selection of sneakers, boots, sandals, and formal shoes for men and women.',
        storeCategory: 'Footwear',
        storeAddress: 'No. 15, Balogun Market, Lagos Island, Lagos',
    });

    // Shipping form state
    const [shippingForm, setShippingForm] = useState({
        pickupAddress: 'No. 15, Balogun Market, Lagos Island, Lagos',
        processingTime: '1-2',
        offerFreeShipping: true,
        freeShippingThreshold: '100000',
    });

    // Payment form state
    const [paymentForm, setPaymentForm] = useState({
        bankName: 'GTBank',
        accountNumber: '0124567890',
        accountName: 'Ayodele Owoetoni',
    });

    // Notification preferences state
    const [notifications, setNotifications] = useState({
        newOrder: true,
        orderStatusChange: true,
        lowStock: true,
        paymentReceived: true,
        newReview: false,
        promotionalEmails: false,
        weeklyReport: true,
        pushNotifications: true,
    });

    // Security form state
    const [securityForm, setSecurityForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 1500);
    };

    const renderProfileTab = () => (
        <div className="space-y-6">
            {/* Avatar Section */}
            <div className="flex items-center gap-6">
                <div className="relative">
                    <Image src={UserImage} alt="Avatar" width={80} height={80} className="rounded-2xl" />
                    <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#365903] rounded-lg flex items-center justify-center cursor-pointer shadow-md hover:bg-[#4A7A08] transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="17 8 12 3 7 8"></polyline>
                            <line x1="12" y1="3" x2="12" y2="15"></line>
                        </svg>
                    </button>
                </div>
                <div>
                    <p className="text-[#0A0D14] text-base font-medium">Profile Photo</p>
                    <p className="text-[#868C98] text-sm">JPG, PNG or GIF. Max 2MB.</p>
                </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">First Name</label>
                    <input
                        type="text"
                        value={profileForm.firstName}
                        onChange={(e) => setProfileForm(p => ({ ...p, firstName: e.target.value }))}
                        className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                    />
                </div>
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Last Name</label>
                    <input
                        type="text"
                        value={profileForm.lastName}
                        onChange={(e) => setProfileForm(p => ({ ...p, lastName: e.target.value }))}
                        className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                    />
                </div>
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Email Address</label>
                    <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm(p => ({ ...p, email: e.target.value }))}
                        className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                    />
                </div>
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Phone Number</label>
                    <input
                        type="tel"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm(p => ({ ...p, phone: e.target.value }))}
                        className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                    />
                </div>
            </div>
            <div>
                <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Bio</label>
                <textarea
                    value={profileForm.bio}
                    onChange={(e) => setProfileForm(p => ({ ...p, bio: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903] resize-none"
                />
            </div>
        </div>
    );

    const renderStoreTab = () => (
        <div className="space-y-6">
            {/* Store Logo & Banner */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Store Logo</label>
                    <div className="border-2 border-dashed border-[#E2E4E9] rounded-xl p-6 flex flex-col items-center gap-2 hover:border-[#365903]/40 transition-colors cursor-pointer">
                        <div className="w-12 h-12 bg-[#F6F8FA] rounded-xl flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#868C98" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21 15 16 10 5 21"></polyline>
                            </svg>
                        </div>
                        <p className="text-[#868C98] text-sm">Click to upload logo</p>
                        <p className="text-[#868C98] text-xs">200 x 200px recommended</p>
                    </div>
                </div>
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Store Banner</label>
                    <div className="border-2 border-dashed border-[#E2E4E9] rounded-xl p-6 flex flex-col items-center gap-2 hover:border-[#365903]/40 transition-colors cursor-pointer">
                        <div className="w-12 h-12 bg-[#F6F8FA] rounded-xl flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#868C98" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21 15 16 10 5 21"></polyline>
                            </svg>
                        </div>
                        <p className="text-[#868C98] text-sm">Click to upload banner</p>
                        <p className="text-[#868C98] text-xs">1200 x 300px recommended</p>
                    </div>
                </div>
            </div>

            {/* Store Details */}
            <div>
                <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Store Name</label>
                <input
                    type="text"
                    value={storeForm.storeName}
                    onChange={(e) => setStoreForm(p => ({ ...p, storeName: e.target.value }))}
                    className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                />
            </div>
            <div>
                <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Store Description</label>
                <textarea
                    value={storeForm.storeDescription}
                    onChange={(e) => setStoreForm(p => ({ ...p, storeDescription: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903] resize-none"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Category</label>
                    <input
                        type="text"
                        value={storeForm.storeCategory}
                        onChange={(e) => setStoreForm(p => ({ ...p, storeCategory: e.target.value }))}
                        className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                    />
                </div>
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Store Address</label>
                    <input
                        type="text"
                        value={storeForm.storeAddress}
                        onChange={(e) => setStoreForm(p => ({ ...p, storeAddress: e.target.value }))}
                        className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                    />
                </div>
            </div>
        </div>
    );

    const renderShippingTab = () => (
        <div className="space-y-6">
            <div>
                <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Pickup Address</label>
                <input
                    type="text"
                    value={shippingForm.pickupAddress}
                    onChange={(e) => setShippingForm(p => ({ ...p, pickupAddress: e.target.value }))}
                    className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                />
                <p className="text-[#868C98] text-xs mt-1">This is where carriers will pick up orders for delivery.</p>
            </div>

            <div>
                <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Order Processing Time</label>
                <div className="flex items-center gap-3">
                    <select
                        value={shippingForm.processingTime}
                        onChange={(e) => setShippingForm(p => ({ ...p, processingTime: e.target.value }))}
                        className="h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903] cursor-pointer"
                    >
                        <option value="1">Same day</option>
                        <option value="1-2">1-2 business days</option>
                        <option value="2-3">2-3 business days</option>
                        <option value="3-5">3-5 business days</option>
                    </select>
                </div>
            </div>

            <hr className="border-[#E2E4E9]" />

            <div className="flex items-center justify-between">
                <div>
                    <p className="text-[#0A0D14] text-sm font-medium">Offer Free Shipping</p>
                    <p className="text-[#868C98] text-xs">Offer free delivery for orders above a certain amount</p>
                </div>
                <button
                    onClick={() => setShippingForm(p => ({ ...p, offerFreeShipping: !p.offerFreeShipping }))}
                    className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${shippingForm.offerFreeShipping ? 'bg-[#365903]' : 'bg-[#E2E4E9]'}`}
                >
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform ${shippingForm.offerFreeShipping ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
                </button>
            </div>

            {shippingForm.offerFreeShipping && (
                <div>
                    <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Free Shipping Threshold</label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#525866] text-sm font-medium">₦</span>
                        <input
                            type="text"
                            value={shippingForm.freeShippingThreshold}
                            onChange={(e) => setShippingForm(p => ({ ...p, freeShippingThreshold: e.target.value.replace(/[^0-9]/g, '') }))}
                            className="w-full md:w-64 h-11 pl-8 pr-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                        />
                    </div>
                </div>
            )}
        </div>
    );

    const renderPaymentTab = () => (
        <div className="space-y-6">
            <div className="bg-[#F8FAF5] border border-[#D4E7B6] rounded-xl p-4 flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-[#EAFAE4] rounded-full shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F9E10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                </div>
                <div>
                    <p className="text-[#365903] text-sm font-medium">Bank Account Verified</p>
                    <p className="text-[#525866] text-xs">Your bank details have been verified and are active for payouts.</p>
                </div>
            </div>

            <div className="border border-[#E2E4E9] rounded-2xl p-6 shadow-[0px_1px_2px_0px_#E4E5E73D]">
                <div className="flex justify-between items-start mb-5">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#FD5F08] rounded-xl flex items-center justify-center">
                            <span className="text-white text-sm font-bold">GT</span>
                        </div>
                        <div>
                            <p className="text-[#0A0D14] text-base font-medium">Primary Bank Account</p>
                            <p className="text-[#868C98] text-sm">Used for all payouts and withdrawals</p>
                        </div>
                    </div>
                    <div className="bg-[#EAFAE4] text-[#5F9E10] text-xs font-medium px-2.5 py-1 rounded-full">Default</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                        <label className="text-[#525866] text-xs font-medium mb-1 block uppercase">Bank Name</label>
                        <input
                            type="text"
                            value={paymentForm.bankName}
                            onChange={(e) => setPaymentForm(p => ({ ...p, bankName: e.target.value }))}
                            className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                        />
                    </div>
                    <div>
                        <label className="text-[#525866] text-xs font-medium mb-1 block uppercase">Account Number</label>
                        <input
                            type="text"
                            value={paymentForm.accountNumber}
                            onChange={(e) => setPaymentForm(p => ({ ...p, accountNumber: e.target.value }))}
                            className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                        />
                    </div>
                    <div>
                        <label className="text-[#525866] text-xs font-medium mb-1 block uppercase">Account Holder</label>
                        <input
                            type="text"
                            value={paymentForm.accountName}
                            onChange={(e) => setPaymentForm(p => ({ ...p, accountName: e.target.value }))}
                            className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                        />
                    </div>
                </div>
            </div>

            <button className="flex items-center gap-2 text-[#365903] text-sm font-medium hover:underline cursor-pointer">
                <span className="text-lg">+</span>
                Add another bank account
            </button>
        </div>
    );

    const renderNotificationsTab = () => {
        const toggleNotification = (key: keyof typeof notifications) => {
            setNotifications(n => ({ ...n, [key]: !n[key] }));
        };

        const NotifToggle = ({ label, description, value, onToggle }: { label: string; description: string; value: boolean; onToggle: () => void }) => (
            <div className="flex items-center justify-between py-4 border-b border-[#F0F2F5] last:border-b-0">
                <div>
                    <p className="text-[#0A0D14] text-sm font-medium">{label}</p>
                    <p className="text-[#868C98] text-xs">{description}</p>
                </div>
                <button
                    onClick={onToggle}
                    className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${value ? 'bg-[#365903]' : 'bg-[#E2E4E9]'}`}
                >
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform ${value ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
                </button>
            </div>
        );

        return (
            <div className="space-y-6">
                <div>
                    <h4 className="text-[#0A0D14] text-sm font-semibold mb-1">Order Notifications</h4>
                    <p className="text-[#868C98] text-xs mb-3">Control how you receive notifications about order activity</p>
                    <div className="border border-[#E2E4E9] rounded-xl px-5">
                        <NotifToggle label="New Order Received" description="Get notified when a customer places a new order" value={notifications.newOrder} onToggle={() => toggleNotification('newOrder')} />
                        <NotifToggle label="Order Status Changes" description="Updates when order status changes (shipped, delivered, etc.)" value={notifications.orderStatusChange} onToggle={() => toggleNotification('orderStatusChange')} />
                        <NotifToggle label="Low Stock Alerts" description="Get notified when a product is running low on stock" value={notifications.lowStock} onToggle={() => toggleNotification('lowStock')} />
                        <NotifToggle label="Payment Received" description="Confirmation when a payment is credited to your wallet" value={notifications.paymentReceived} onToggle={() => toggleNotification('paymentReceived')} />
                        <NotifToggle label="New Review" description="Get notified when a customer leaves a review" value={notifications.newReview} onToggle={() => toggleNotification('newReview')} />
                    </div>
                </div>

                <div>
                    <h4 className="text-[#0A0D14] text-sm font-semibold mb-1">General</h4>
                    <p className="text-[#868C98] text-xs mb-3">Other notification preferences</p>
                    <div className="border border-[#E2E4E9] rounded-xl px-5">
                        <NotifToggle label="Promotional Emails" description="Receive emails about promotions, tips, and updates from Footies" value={notifications.promotionalEmails} onToggle={() => toggleNotification('promotionalEmails')} />
                        <NotifToggle label="Weekly Performance Report" description="Receive a weekly summary of your store performance" value={notifications.weeklyReport} onToggle={() => toggleNotification('weeklyReport')} />
                        <NotifToggle label="Push Notifications" description="Receive push notifications on your device" value={notifications.pushNotifications} onToggle={() => toggleNotification('pushNotifications')} />
                    </div>
                </div>
            </div>
        );
    };

    const renderSecurityTab = () => (
        <div className="space-y-6">
            <div>
                <h4 className="text-[#0A0D14] text-sm font-semibold mb-4">Change Password</h4>
                <div className="space-y-4 max-w-md">
                    <div>
                        <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Current Password</label>
                        <input
                            type="password"
                            value={securityForm.currentPassword}
                            onChange={(e) => setSecurityForm(p => ({ ...p, currentPassword: e.target.value }))}
                            placeholder="Enter current password"
                            className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                        />
                    </div>
                    <div>
                        <label className="text-[#0A0D14] text-sm font-medium mb-2 block">New Password</label>
                        <input
                            type="password"
                            value={securityForm.newPassword}
                            onChange={(e) => setSecurityForm(p => ({ ...p, newPassword: e.target.value }))}
                            placeholder="Enter new password"
                            className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                        />
                    </div>
                    <div>
                        <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Confirm New Password</label>
                        <input
                            type="password"
                            value={securityForm.confirmPassword}
                            onChange={(e) => setSecurityForm(p => ({ ...p, confirmPassword: e.target.value }))}
                            placeholder="Re-enter new password"
                            className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]"
                        />
                    </div>
                </div>
            </div>

            <hr className="border-[#E2E4E9]" />

            <div>
                <h4 className="text-[#0A0D14] text-sm font-semibold mb-1">Active Sessions</h4>
                <p className="text-[#868C98] text-xs mb-4">Devices where your account is currently logged in</p>

                <div className="space-y-3">
                    {[
                        { device: 'MacBook Pro — Chrome', location: 'Lagos, Nigeria', time: 'Current session', isCurrent: true },
                        { device: 'iPhone 14 Pro — Safari', location: 'Lagos, Nigeria', time: 'Last active 2 hours ago', isCurrent: false },
                        { device: 'Windows PC — Edge', location: 'Ibadan, Nigeria', time: 'Last active 3 days ago', isCurrent: false },
                    ].map((session, i) => (
                        <div key={i} className="border border-[#E2E4E9] rounded-xl p-4 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#F6F8FA] rounded-xl flex items-center justify-center">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#525866" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                                        <line x1="8" y1="21" x2="16" y2="21"></line>
                                        <line x1="12" y1="17" x2="12" y2="21"></line>
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[#0A0D14] text-sm font-medium">{session.device}</p>
                                    <p className="text-[#868C98] text-xs">{session.location} · {session.time}</p>
                                </div>
                            </div>
                            {session.isCurrent ? (
                                <div className="bg-[#EAFAE4] text-[#5F9E10] text-xs font-medium px-2.5 py-1 rounded-full">This device</div>
                            ) : (
                                <button className="text-[#D82C2C] text-xs font-medium hover:underline cursor-pointer">Revoke</button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <hr className="border-[#E2E4E9]" />

            <div className="bg-[#FFF5F5] border border-[#FFC9C9] rounded-xl p-4">
                <h4 className="text-[#D82C2C] text-sm font-semibold mb-1">Danger Zone</h4>
                <p className="text-[#868C98] text-xs mb-3">Once deleted, your account and all associated data cannot be recovered.</p>
                <button className="px-4 py-2 border border-[#D82C2C] text-[#D82C2C] text-sm font-medium rounded-xl hover:bg-[#D82C2C] hover:text-white cursor-pointer transition-colors">
                    Delete Account
                </button>
            </div>
        </div>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'profile': return renderProfileTab();
            case 'store': return renderStoreTab();
            case 'shipping': return renderShippingTab();
            case 'payment': return renderPaymentTab();
            case 'notifications': return renderNotificationsTab();
            case 'security': return renderSecurityTab();
        }
    };

    return (
        <div className="min-h-screen bg-[#F6F8FA]">
            {/* Header */}
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-[16px] font-medium text-[#0A0D14]">Settings</h1>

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
                {/* Title */}
                <div className="flex items-center gap-2 mb-6">
                    <SettingsIcon />
                    <h2 className="text-[#0A0D14] text-lg font-semibold">Settings</h2>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Sidebar Tabs */}
                    <div className="w-full md:w-56 shrink-0">
                        <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {settingsTabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => setActiveTab(tab.value)}
                                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${activeTab === tab.value
                                        ? 'bg-[#F6F8FA] text-[#0A0D14]'
                                        : 'text-[#525866] hover:bg-[#F6F8FA]/50'
                                        }`}
                                >
                                    <span className="text-base">{tab.icon}</span>
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 min-w-0">
                        <div className="border border-[#E2E4E9] rounded-2xl p-6 shadow-[0px_1px_2px_0px_#E4E5E73D]">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="text-[#0A0D14] text-base font-semibold capitalize">{activeTab}</h3>
                                    <p className="text-[#868C98] text-xs mt-0.5">
                                        {activeTab === 'profile' && 'Manage your personal information'}
                                        {activeTab === 'store' && 'Customize your store appearance'}
                                        {activeTab === 'shipping' && 'Configure shipping and delivery options'}
                                        {activeTab === 'payment' && 'Manage your bank accounts and payouts'}
                                        {activeTab === 'notifications' && 'Control your notification preferences'}
                                        {activeTab === 'security' && 'Secure your account'}
                                    </p>
                                </div>
                            </div>

                            {renderContent()}

                            {/* Save Button */}
                            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-[#F0F2F5]">
                                <button className="h-10 px-6 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm font-medium hover:bg-[#F6F8FA] cursor-pointer transition-colors">
                                    Cancel
                                </button>
                                <Button variant="primary" onClick={handleSave} className="!w-auto px-6 cursor-pointer">
                                    {isSaving ? 'Saving...' : 'Save Changes'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
