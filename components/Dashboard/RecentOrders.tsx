'use client';

import SearchIcon from '../SVG/searchIcon';
import FilterIcon from '../SVG/FilterIcon';
import SortIcon from '../SVG/SortIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import BoxArrowIcon from '../SVG/boxArrowDown';
import EmptyOrders from '../SVG/EmptyOrders';


const orders = [
    { id: '#8571C23', date: '15 Sep, 2025', customer: 'Linda Okeke', product: 'Nike Running Shoes (1)', amount: '₦27,000', delivery: 'Pickup', status: 'Completed', statusColor: 'bg-[#EAFAE4] text-[#5F9E10]' },
    { id: '#1234O54', date: '28 Sep, 2025', Fisayo: 'Bakare', customer: 'Fisayo Bakare', product: 'Reebok Classic (4)', amount: '₦41,000', delivery: 'Pickup', status: 'Completed', statusColor: 'bg-[#EAFAE4] text-[#5F9E10]' },
    { id: '#6699F78', date: '20 Sep, 2025', customer: 'Chidinma Eze', product: 'Reebok Classic (2)', amount: '₦33,000', delivery: 'Door Delivery', status: 'Ongoing', statusColor: 'bg-[#FFF2E5] text-[#FD5F08]' },
    { id: '#7693L16', date: '25 Sep, 2025', customer: 'Oluwaseun Adebayo', product: 'Asics Gel-Kayano (1)', amount: '₦38,000', delivery: 'Door Delivery', status: 'Completed', statusColor: 'bg-[#EAFAE4] text-[#5F9E10]' },
    { id: '#4567D89', date: '01 Oct, 2025', customer: 'Toluwa Bamidele', product: 'Vans Slip-Ons (4)', amount: '₦50,000', delivery: 'Door Delivery', status: 'Cancelled', statusColor: 'bg-[#FFE5E5] text-[#D82C2C]' },
    { id: '#8820J12', date: '22 Sep, 2025', customer: 'Emeka Ibe', product: 'New Balance Sneakers (1)', amount: '₦29,500', delivery: 'Pickup', status: 'Ongoing', statusColor: 'bg-[#FFF2E5] text-[#FD5F08]' },
    { id: '#7890X21', date: '03 Oct, 2025', customer: 'Kehinde Ogunleye', product: 'Hoka One One (1)', amount: '₦36,000', delivery: 'Pickup', status: 'Ongoing', statusColor: 'bg-[#FFF2E5] text-[#FD5F08]' },
    { id: '#1548M49', date: '18 Sep, 2025', customer: 'Samuel Adeyemi', product: 'Puma Sportswear (3)', amount: '₦45,000', delivery: 'Door Delivery', status: 'Ongoing', statusColor: 'bg-[#FFF2E5] text-[#FD5F08]' },
];

export default function RecentOrders() {
    return (
        <div className="w-full bg-white rounded-2xl border border-[#E2E4E9] p-5 shadow-[0_2px_4px_0_#1B1C1D0A] mt-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h3 className="text-[#0A0D14] text-[16px] font-semibold mb-2 md:mb-0">Recent Orders</h3>
                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-auto">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full md:w-[280px] h-10 pl-10 pr-4 bg-white border border-[#E2E4E9] rounded-xl text-sm focus:outline-none focus:border-[#38C793]"
                        />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2">
                            <SearchIcon width="16" height="16" />
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer">
                            <FilterIcon />
                            Filter
                        </button>
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 border border-[#E2E4E9] rounded-xl text-[#525866] text-sm hover:bg-gray-50 cursor-pointer">
                            <SortIcon />
                            Sort by
                            <ChevronDownNoOutline fill="#525866" width='8' height='8' />
                        </button>
                    </div>
                </div>
            </div>

            <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[900px]">
                    <thead>
                        <tr className="bg-[#F8F9FB] border-y border-[#E2E4E9]">
                            <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Order ID</th>
                            <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Date</th>
                            <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Customer Name</th>
                            <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Product/Quantity</th>
                            <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Amount</th>
                            <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Delivery Method</th>
                            <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order, index) => (
                            <tr key={index} className="border-b border-[#F0F2F5] hover:bg-gray-50">
                                <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{order.id}</td>
                                <td className="py-4 px-4 text-[#525866] text-sm">{order.date}</td>
                                <td className="py-4 px-4 text-[#0A0D14] text-sm">{order.customer}</td>
                                <td className="py-4 px-4 text-[#525866] text-sm">{order.product}</td>
                                <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{order.amount}</td>
                                <td className="py-4 px-4 text-[#525866] text-sm">{order.delivery}</td>
                                <td className="py-4 px-4">
                                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-transparent ${order.statusColor}`}>
                                        {/* Simple dot or icon based on status */}
                                        <div className={`w-1.5 h-1.5 rounded-full ${order.status === 'Completed' ? 'bg-[#5F9E10]' :
                                            order.status === 'Cancelled' ? 'bg-[#D82C2C]' :
                                                'bg-[#FD5F08]'
                                            }`}></div>
                                        {order.status}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
