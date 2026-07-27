'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import SearchIcon from '../SVG/searchIcon';
import FilterIcon from '../SVG/FilterIcon';
import SortIcon from '../SVG/SortIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import WalletIcon from '../SVG/walletIcon';
import ExportIcon from '../SVG/exportIcon';

type TransactionType = 'All' | 'Credit' | 'Debit';

interface Transaction {
    id: string;
    date: string;
    description: string;
    reference: string;
    type: 'Credit' | 'Debit';
    amount: string;
    rawAmount: number;
    balance: string;
    status: 'Completed' | 'Pending' | 'Failed';
}

const statusStyles: Record<string, string> = {
    Completed: 'bg-[#EAFAE4] text-[#5F9E10]',
    Pending: 'bg-[#FFF8EB] text-[#E5A000]',
    Failed: 'bg-[#FFE5E5] text-[#D82C2C]',
};

const statusDotStyles: Record<string, string> = {
    Completed: 'bg-[#5F9E10]',
    Pending: 'bg-[#E5A000]',
    Failed: 'bg-[#D82C2C]',
};

const mockTransactions: Transaction[] = [
    { id: 'TXN-001', date: '25 May, 2026', description: 'Order #ORD-8574 payment', reference: 'PAY-38291', type: 'Credit', amount: '+₦38,000', rawAmount: 38000, balance: '₦485,200', status: 'Completed' },
    { id: 'TXN-002', date: '24 May, 2026', description: 'Withdrawal to GTBank ****4521', reference: 'WTH-19283', type: 'Debit', amount: '-₦150,000', rawAmount: -150000, balance: '₦447,200', status: 'Completed' },
    { id: 'TXN-003', date: '24 May, 2026', description: 'Order #ORD-8573 payment', reference: 'PAY-38290', type: 'Credit', amount: '+₦33,000', rawAmount: 33000, balance: '₦597,200', status: 'Completed' },
    { id: 'TXN-004', date: '23 May, 2026', description: 'Order #ORD-8572 payment', reference: 'PAY-38289', type: 'Credit', amount: '+₦54,000', rawAmount: 54000, balance: '₦564,200', status: 'Completed' },
    { id: 'TXN-005', date: '23 May, 2026', description: 'Platform commission fee', reference: 'FEE-00412', type: 'Debit', amount: '-₦5,400', rawAmount: -5400, balance: '₦510,200', status: 'Completed' },
    { id: 'TXN-006', date: '22 May, 2026', description: 'Order #ORD-8576 payment', reference: 'PAY-38288', type: 'Credit', amount: '+₦19,500', rawAmount: 19500, balance: '₦515,600', status: 'Completed' },
    { id: 'TXN-007', date: '21 May, 2026', description: 'Withdrawal to GTBank ****4521', reference: 'WTH-19282', type: 'Debit', amount: '-₦200,000', rawAmount: -200000, balance: '₦496,100', status: 'Completed' },
    { id: 'TXN-008', date: '20 May, 2026', description: 'Order #ORD-8578 payment', reference: 'PAY-38287', type: 'Credit', amount: '+₦135,000', rawAmount: 135000, balance: '₦696,100', status: 'Completed' },
    { id: 'TXN-009', date: '19 May, 2026', description: 'Order #ORD-8579 payment', reference: 'PAY-38286', type: 'Credit', amount: '+₦27,000', rawAmount: 27000, balance: '₦561,100', status: 'Completed' },
    { id: 'TXN-010', date: '18 May, 2026', description: 'Order #ORD-8580 refund issued', reference: 'REF-00201', type: 'Debit', amount: '-₦31,000', rawAmount: -31000, balance: '₦534,100', status: 'Completed' },
    { id: 'TXN-011', date: '17 May, 2026', description: 'Withdrawal to GTBank ****4521', reference: 'WTH-19281', type: 'Debit', amount: '-₦100,000', rawAmount: -100000, balance: '₦565,100', status: 'Pending' },
    { id: 'TXN-012', date: '16 May, 2026', description: 'Order #ORD-8582 payment', reference: 'PAY-38285', type: 'Credit', amount: '+₦16,400', rawAmount: 16400, balance: '₦665,100', status: 'Completed' },
];

const tabs: { label: string; value: TransactionType }[] = [
    { label: 'All Transactions', value: 'All' },
    { label: 'Credits', value: 'Credit' },
    { label: 'Debits', value: 'Debit' },
];

export default function Wallet() {
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [activeTab, setActiveTab] = useState<TransactionType>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [withdrawAmount, setWithdrawAmount] = useState('');
    const itemsPerPage = 8;

    const filteredTransactions = useMemo(() => {
        let filtered = mockTransactions;

        if (activeTab !== 'All') {
            filtered = filtered.filter(t => t.type === activeTab);
        }

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(t =>
                t.id.toLowerCase().includes(query) ||
                t.description.toLowerCase().includes(query) ||
                t.reference.toLowerCase().includes(query)
            );
        }

        return filtered;
    }, [activeTab, searchQuery]);

    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
    const paginatedTransactions = filteredTransactions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const getTabCount = (tab: TransactionType) => {
        if (tab === 'All') return mockTransactions.length;
        return mockTransactions.filter(t => t.type === tab).length;
    };

    return (
        <div className="min-h-screen bg-[#F6F8FA]">
            {/* Header */}
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-[16px] font-medium text-[#0A0D14]">Wallet</h1>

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
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div className="flex items-center gap-2">
                        <WalletIcon />
                        <h2 className="text-[#0A0D14] text-lg font-semibold">Wallet Overview</h2>
                    </div>
                </div>

                {/* Balance Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {/* Available Balance */}
                    <div className="relative overflow-hidden border border-[#E2E4E9] rounded-2xl p-6 shadow-[0px_1px_2px_0px_#E4E5E73D] bg-gradient-to-br from-[#365903] to-[#4A7A08]">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8"></div>
                        <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-6 -translate-x-6"></div>
                        <p className="text-white/80 text-sm font-medium mb-1">Available Balance</p>
                        <p className="text-white text-[28px] font-bold tracking-tight">₦485,200</p>
                        <div className="flex items-center gap-2 mt-3">
                            <button
                                onClick={() => setShowWithdrawModal(true)}
                                className="bg-white/20 hover:bg-white/30 text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer backdrop-blur-sm"
                            >
                                Withdraw Funds
                            </button>
                        </div>
                    </div>

                    {/* Pending Balance */}
                    <div className="border border-[#E2E4E9] rounded-2xl p-6 shadow-[0px_1px_2px_0px_#E4E5E73D] bg-white">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-2 h-2 rounded-full bg-[#E5A000]"></div>
                            <p className="text-[#525866] text-sm font-medium">Pending Balance</p>
                        </div>
                        <p className="text-[#0A0D14] text-[28px] font-bold tracking-tight">₦100,000</p>
                        <p className="text-[#868C98] text-xs mt-3">From 1 pending withdrawal</p>
                    </div>

                    {/* Total Withdrawn */}
                    <div className="border border-[#E2E4E9] rounded-2xl p-6 shadow-[0px_1px_2px_0px_#E4E5E73D] bg-white">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-2 h-2 rounded-full bg-[#5F9E10]"></div>
                            <p className="text-[#525866] text-sm font-medium">Total Withdrawn</p>
                        </div>
                        <p className="text-[#0A0D14] text-[28px] font-bold tracking-tight">₦450,000</p>
                        <p className="text-[#868C98] text-xs mt-3">Across 3 withdrawals this month</p>
                    </div>
                </div>

                {/* Payout Info Banner */}
                <div className="bg-[#F8FAF5] border border-[#D4E7B6] rounded-xl p-4 mb-6 flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-[#EAFAE4] rounded-full shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F9E10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="16" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                    </div>
                    <div>
                        <p className="text-[#365903] text-sm font-medium">Automatic Payouts Active</p>
                        <p className="text-[#525866] text-xs">Funds are settled to your bank account (GTBank ****4521) every Monday and Thursday.</p>
                    </div>
                </div>

                {/* Transaction History Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                    <h3 className="text-[#0A0D14] text-base font-semibold">Transaction History</h3>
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
                                placeholder="Search by transaction ID, description, or reference..."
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
                {paginatedTransactions.length > 0 ? (
                    <>
                        <div className="w-full overflow-x-auto">
                            <table className="w-full min-w-[900px]">
                                <thead>
                                    <tr className="bg-[#F8F9FB] border-y border-[#E2E4E9]">
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Transaction ID</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Date</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Description</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Reference</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Type</th>
                                        <th className="py-3 px-4 text-right text-[#525866] text-xs font-medium uppercase">Amount</th>
                                        <th className="py-3 px-4 text-right text-[#525866] text-xs font-medium uppercase">Balance</th>
                                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedTransactions.map((txn) => (
                                        <tr
                                            key={txn.id}
                                            className="border-b border-[#F0F2F5] hover:bg-[#F9FAFB] transition-colors"
                                        >
                                            <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{txn.id}</td>
                                            <td className="py-4 px-4 text-[#525866] text-sm">{txn.date}</td>
                                            <td className="py-4 px-4 text-[#525866] text-sm max-w-[250px] truncate">{txn.description}</td>
                                            <td className="py-4 px-4 text-[#868C98] text-sm font-mono">{txn.reference}</td>
                                            <td className="py-4 px-4">
                                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${txn.type === 'Credit' ? 'bg-[#EAFAE4] text-[#5F9E10]' : 'bg-[#FFF2E5] text-[#FD5F08]'}`}>
                                                    {txn.type}
                                                </div>
                                            </td>
                                            <td className={`py-4 px-4 text-sm font-semibold text-right ${txn.rawAmount >= 0 ? 'text-[#5F9E10]' : 'text-[#D82C2C]'}`}>
                                                {txn.amount}
                                            </td>
                                            <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium text-right">{txn.balance}</td>
                                            <td className="py-4 px-4">
                                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[txn.status]}`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${statusDotStyles[txn.status]}`}></div>
                                                    {txn.status}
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
                                    Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} transactions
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
                        <div className="w-16 h-16 bg-[#F6F8FA] rounded-full flex items-center justify-center mb-4">
                            <WalletIcon />
                        </div>
                        <h3 className="text-[#0A0D14] text-base font-medium mb-2">
                            {searchQuery ? 'No transactions match your search' : 'No transactions yet'}
                        </h3>
                        <p className="text-[#525866] text-sm">
                            {searchQuery ? 'Try adjusting your search or filters' : 'Your transaction history will appear here once you start receiving orders'}
                        </p>
                    </div>
                )}
            </div>

            {/* Withdraw Modal */}
            {showWithdrawModal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowWithdrawModal(false)}>
                    <div
                        className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl mx-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-[#0A0D14] text-lg font-semibold">Withdraw Funds</h3>
                            <button
                                onClick={() => setShowWithdrawModal(false)}
                                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#F6F8FA] cursor-pointer text-[#868C98]"
                            >✕</button>
                        </div>

                        <div className="mb-6">
                            <p className="text-[#525866] text-sm mb-1">Available Balance</p>
                            <p className="text-[#0A0D14] text-2xl font-bold">₦485,200</p>
                        </div>

                        <div className="mb-4">
                            <label className="text-[#0A0D14] text-sm font-medium mb-2 block">Withdrawal Amount</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#525866] text-sm font-medium">₦</span>
                                <input
                                    type="text"
                                    value={withdrawAmount}
                                    onChange={(e) => setWithdrawAmount(e.target.value.replace(/[^0-9,]/g, ''))}
                                    placeholder="0"
                                    className="w-full h-12 pl-8 pr-4 bg-white border border-[#E2E4E9] rounded-xl text-lg font-semibold focus:outline-none focus:border-[#365903]"
                                />
                            </div>
                        </div>

                        <div className="bg-[#F6F8FA] rounded-xl p-4 mb-6">
                            <p className="text-[#525866] text-xs font-medium mb-2">WITHDRAW TO</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#FD5F08] rounded-lg flex items-center justify-center">
                                    <span className="text-white text-xs font-bold">GT</span>
                                </div>
                                <div>
                                    <p className="text-[#0A0D14] text-sm font-medium">GTBank</p>
                                    <p className="text-[#868C98] text-xs">****4521 — Ayodele Owoetoni</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowWithdrawModal(false)}
                                className="flex-1 h-11 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm font-medium hover:bg-[#F6F8FA] cursor-pointer transition-colors"
                            >Cancel</button>
                            <button
                                onClick={() => { setShowWithdrawModal(false); setWithdrawAmount(''); }}
                                className="flex-1 h-11 rounded-xl text-white text-sm font-medium cursor-pointer transition-all hover:scale-[0.98]"
                                style={{
                                    background: 'linear-gradient(0deg, #365903, #365903), linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 100%)',
                                }}
                            >Confirm Withdrawal</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
