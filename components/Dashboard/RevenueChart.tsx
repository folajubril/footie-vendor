'use client';

import { useState } from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CalendarOutlineIcon from '../SVG/calenderOutline';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import LineChartToggleIcon from '../SVG/LineChartToggleIcon';
import BarChartToggleIcon from '../SVG/BarChartToggleIcon';

const data = [
    { name: 'Jan', value: 2500000 },
    { name: 'Feb', value: 6500000 },
    { name: 'Mar', value: 4500000 },
    { name: 'Apr', value: 9500000 },
    { name: 'May', value: 5500000 },
    { name: 'Jun', value: 8500000 },
    { name: 'Jul', value: 4500000 },
    { name: 'Aug', value: 12500000 },
    { name: 'Sep', value: 6500000 },
    { name: 'Oct', value: 9500000 },
    { name: 'Nov', value: 7500000 },
    { name: 'Dec', value: 16500000 },
];

export default function RevenueChart() {
    const [chartType, setChartType] = useState<'line' | 'bar'>('line');

    return (
        <div className="w-full lg:w-[65%] bg-white rounded-2xl border border-[#E2E4E9] p-5 shadow-[0_2px_4px_0_#1B1C1D0A] flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-[#525866] text-sm font-normal mb-1">Revenue</h3>
                    <div className="flex items-baseline gap-1">
                        <span className="text-[#0A0D14] text-2xl font-medium">₦19,234,489</span>
                        <span className="text-[#868C98] text-sm">.00</span>
                    </div>
                </div>
                <div className='p-1.5 items-center rounded-xl border justify-between border-[#E2E4E9] bg-white w-[120px] h-8 flex gap-1.5 text-[#525866] cursor-pointer hover:bg-gray-50'>
                    <CalendarOutlineIcon />
                    <p className='text-normal text-[12px]'>This Month</p>
                    <ChevronDownNoOutline fill="#525866" width='8' height='8' />
                </div>
            </div>

            <div className="flex bg-[#F6F8FA] rounded-md p-1 w-fit mb-4">
                <button
                    onClick={() => setChartType('line')}
                    className={`p-1 rounded-[4px] transition-all ${chartType === 'line' ? 'bg-white shadow-sm' : 'hover:bg-gray-200/50'}`}
                >
                    <LineChartToggleIcon fill={chartType === 'line' ? '#0A0D14' : '#525866'} />
                </button>
                <div className="w-[1px] h-4 bg-[#E2E4E9] mx-1 self-center"></div>
                <button
                    onClick={() => setChartType('bar')}
                    className={`p-1 rounded-[4px] transition-all ${chartType === 'bar' ? 'bg-white shadow-sm' : 'hover:bg-gray-200/50'}`}
                >
                    <BarChartToggleIcon fill={chartType === 'bar' ? '#0A0D14' : '#525866'} />
                </button>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    {chartType === 'line' ? (
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#38C793" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#38C793" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#F0F2F5" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#525866', fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#525866', fontSize: 12 }}
                                tickFormatter={(value) => {
                                    if (value >= 1000000) return `₦${(value / 1000000).toFixed(1)}m`;
                                    if (value >= 1000) return `₦${(value / 1000).toFixed(0)}k`;
                                    return `₦${value}`;
                                }}
                            />
                            <Tooltip formatter={(value: any) => [value ? `₦${value.toLocaleString()}` : '0', 'Revenue']} />
                            <Area type="monotone" dataKey="value" stroke="#FD5F08" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                        </AreaChart>
                    ) : (
                        <BarChart data={data}>
                            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#F0F2F5" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#525866', fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#525866', fontSize: 12 }}
                                tickFormatter={(value) => {
                                    if (value >= 1000000) return `₦${(value / 1000000).toFixed(1)}m`;
                                    if (value >= 1000) return `₦${(value / 1000).toFixed(0)}k`;
                                    return `₦${value}`;
                                }}
                            />
                            <Tooltip cursor={{ fill: 'transparent' }} formatter={(value: any) => [value ? `₦${value.toLocaleString()}` : '0', 'Revenue']} />
                            <Bar dataKey="value" fill="#FD5F08" radius={[4, 4, 0, 0]} barSize={20} />
                        </BarChart>
                    )}
                </ResponsiveContainer>
            </div>
        </div>
    );
}
