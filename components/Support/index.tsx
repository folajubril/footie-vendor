'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import SearchIcon from '../SVG/searchIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import SupportIcon from '../SVG/supportIcon';
import Button from '../General/Button';

interface FAQ {
    question: string;
    answer: string;
}

const faqs: FAQ[] = [
    { question: 'How do I process and ship an order?', answer: 'Navigate to Orders → click on the pending order → click "Process Order" to update the status. Once packaged, click "Mark as Shipped" and enter the tracking details.' },
    { question: 'When do I get paid for orders?', answer: 'Payments are settled automatically every Friday to your registered bank account. You can also request manual withdrawals from the Wallet page at any time.' },
    { question: 'How do I add or edit products?', answer: 'Go to Inventory → click "Add Product" to create a new listing, or click on any existing product to edit its details, images, pricing, or stock levels.' },
    { question: 'What happens when a customer requests a return?', answer: 'You will receive a notification. Go to Orders → find the order → review the return request and either approve or decline it with a reason.' },
    { question: 'How do I get my store verified?', answer: 'Go to Settings → Store tab. Upload your business registration documents and a valid government-issued ID. Verification typically takes 2-3 business days.' },
    { question: 'Can I offer discounts or promotions?', answer: 'Yes! You can create discount codes and run promotions from the Marketing section (coming soon). For now, you can adjust prices directly on individual products.' },
];

const contactOptions = [
    { icon: '💬', title: 'Live Chat', description: 'Chat with our support team in real-time', action: 'Start Chat', available: true },
    { icon: '📧', title: 'Email Support', description: 'Send us an email and we\'ll respond within 24 hours', action: 'Send Email', available: true },
    { icon: '📞', title: 'Phone Support', description: 'Call us during business hours (Mon-Fri, 9AM-5PM)', action: 'Call Now', available: true },
];

export default function Support() {
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [ticketForm, setTicketForm] = useState({ subject: '', category: 'order', message: '' });
    const [showTicketForm, setShowTicketForm] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmitTicket = () => {
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setShowTicketForm(false);
            setTicketForm({ subject: '', category: 'order', message: '' });
        }, 2500);
    };

    return (
        <div className="min-h-screen bg-[#F6F8FA]">
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-[16px] font-medium text-[#0A0D14]">Support</h1>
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
                <div className="flex items-center gap-2 mb-6">
                    <SupportIcon />
                    <h2 className="text-[#0A0D14] text-lg font-semibold">Help & Support</h2>
                </div>

                {/* Contact Options */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {contactOptions.map((option, i) => (
                        <div key={i} className="border border-[#E2E4E9] rounded-2xl p-5 hover:shadow-md hover:border-[#365903]/20 transition-all cursor-pointer group">
                            <div className="w-11 h-11 bg-[#F6F8FA] rounded-xl flex items-center justify-center text-xl mb-3 group-hover:bg-[#EAFAE4] transition-colors">{option.icon}</div>
                            <h4 className="text-[#0A0D14] text-sm font-semibold">{option.title}</h4>
                            <p className="text-[#868C98] text-xs mt-1 mb-3">{option.description}</p>
                            <p className="text-[#365903] text-sm font-medium">{option.action} →</p>
                        </div>
                    ))}
                </div>

                {/* Submit Ticket */}
                <div className="border border-[#E2E4E9] rounded-2xl p-6 mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <h3 className="text-[#0A0D14] text-base font-semibold">Submit a Support Ticket</h3>
                            <p className="text-[#868C98] text-xs mt-0.5">Can&apos;t find what you&apos;re looking for? Open a ticket.</p>
                        </div>
                        {!showTicketForm && (
                            <Button variant="primary" onClick={() => setShowTicketForm(true)} className="!w-auto px-4 cursor-pointer">
                                New Ticket
                            </Button>
                        )}
                    </div>

                    {showTicketForm && (
                        <div className="bg-[#FAFBFC] border border-[#E2E4E9] rounded-xl p-5 mt-4">
                            {submitted ? (
                                <div className="flex flex-col items-center py-8">
                                    <div className="w-14 h-14 bg-[#EAFAE4] rounded-full flex items-center justify-center mb-4">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5F9E10" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                                    </div>
                                    <h4 className="text-[#0A0D14] text-base font-semibold mb-1">Ticket Submitted!</h4>
                                    <p className="text-[#868C98] text-sm">We&apos;ll respond within 24 hours. Ticket #TKT-{Math.floor(10000 + Math.random() * 90000)}</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Category</label>
                                        <select value={ticketForm.category} onChange={(e) => setTicketForm(p => ({ ...p, category: e.target.value }))} className="w-full md:w-64 h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903] cursor-pointer">
                                            <option value="order">Order Issue</option>
                                            <option value="payment">Payment / Payout</option>
                                            <option value="product">Product / Inventory</option>
                                            <option value="account">Account / Settings</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Subject</label>
                                        <input type="text" value={ticketForm.subject} onChange={(e) => setTicketForm(p => ({ ...p, subject: e.target.value }))} placeholder="Brief description of your issue" className="w-full h-11 px-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903]" />
                                    </div>
                                    <div>
                                        <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Message</label>
                                        <textarea value={ticketForm.message} onChange={(e) => setTicketForm(p => ({ ...p, message: e.target.value }))} rows={4} placeholder="Describe your issue in detail..." className="w-full px-4 py-3 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#365903] resize-none" />
                                    </div>
                                    <div className="flex justify-end gap-3">
                                        <button onClick={() => setShowTicketForm(false)} className="h-10 px-6 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm font-medium hover:bg-[#F6F8FA] cursor-pointer transition-colors">Cancel</button>
                                        <Button variant="primary" onClick={handleSubmitTicket} className="!w-auto px-6 cursor-pointer">Submit Ticket</Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* FAQs */}
                <div className="border border-[#E2E4E9] rounded-2xl p-6">
                    <h3 className="text-[#0A0D14] text-base font-semibold mb-4">Frequently Asked Questions</h3>
                    <div className="space-y-2">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border border-[#E2E4E9] rounded-xl overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex justify-between items-center px-5 py-4 text-left cursor-pointer hover:bg-[#F9FAFB] transition-colors"
                                >
                                    <p className="text-[#0A0D14] text-sm font-medium pr-4">{faq.question}</p>
                                    <div className={`transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>
                                        <ChevronDownNoOutline fill="#525866" width="10" height="6" />
                                    </div>
                                </button>
                                {openFaq === i && (
                                    <div className="px-5 pb-4">
                                        <p className="text-[#525866] text-sm">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
