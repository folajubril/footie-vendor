import React from 'react';


// Dummy data matching the design
const products = [
    { id: 1, name: 'Chelsea Boot', category: 'Male Boots', price: '₦27,000', stock: 287, stockStatus: 'Normal', total: '₦630,000' },
    { id: 2, name: 'Tundra Work Boots', category: 'Boots', price: '₦27,000', stock: 10, stockStatus: 'Critical', total: '₦1,750,000' },
    { id: 3, name: 'Starlight Stilettos', category: 'Heels', price: '₦27,000', stock: 28, stockStatus: 'Low', total: '₦1,980,000' },
    { id: 4, name: 'Momentum Cross-Trainers', category: 'Athletic', price: '₦27,000', stock: 42, stockStatus: 'Normal', total: '₦1,200,000' },
    { id: 5, name: 'Executive Oxfords', category: 'Formal', price: '₦27,000', stock: 0, stockStatus: 'Critical', total: '₦550,000' },
    { id: 6, name: 'Apex Trail Runners', category: 'Running', price: '₦27,000', stock: 9, stockStatus: 'Critical', total: '₦1,450,000' },
    { id: 7, name: 'Coastal Flip-Flops', category: 'Sandals', price: '₦27,000', stock: 28, stockStatus: 'Normal', total: '₦890,000' },
    { id: 8, name: 'Urban Trail Sneakers', category: 'Sports', price: '₦19,500', stock: 35, stockStatus: 'Normal', total: '₦877,500' },
    { id: 9, name: 'Classic Leather Boots', category: 'Formal', price: '₦45,000', stock: 15, stockStatus: 'Low', total: '₦990,000' },
    { id: 10, name: 'Sustainable Running Shoes', category: 'Sports', price: '₦15,500', stock: 30, stockStatus: 'Normal', total: '₦620,000' },
    { id: 11, name: 'Recycled Material Sandals', category: 'Casual', price: '₦8,200', stock: 50, stockStatus: 'Normal', total: '₦574,000' },
];

const VerticalDotsIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 3.5C8.41421 3.5 8.75 3.16421 8.75 2.75C8.75 2.33579 8.41421 2 8 2C7.58579 2 7.25 2.33579 7.25 2.75C7.25 3.16421 7.58579 3.5 8 3.5Z" stroke="#525866" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 8.75C8.41421 8.75 8.75 8.41421 8.75 8C8.75 7.58579 8.41421 7.25 8 7.25C7.58579 7.25 7.25 7.58579 7.25 8C7.25 8.41421 7.58579 8.75 8 8.75Z" stroke="#525866" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 14C8.41421 14 8.75 13.6642 8.75 13.25C8.75 12.8358 8.41421 12.5 8 12.5C7.58579 12.5 7.25 12.8358 7.25 13.25C7.25 13.6642 7.58579 14 8 14Z" stroke="#525866" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

interface ProductTableProps {
    onProductClick?: (product: any) => void;
}

export default function ProductTable({ onProductClick }: ProductTableProps) {
    return (
        <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px]">
                <thead>
                    <tr className="bg-[#F8F9FB] border-y border-[#E2E4E9]">
                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Product Name</th>
                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Categories</th>
                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Unit Price</th>
                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Quantity/Stock Level</th>
                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase">Total Amount</th>
                        <th className="py-3 px-4 text-left text-[#525866] text-xs font-medium uppercase w-8"></th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr
                            key={product.id}
                            className="border-b border-[#F0F2F5] hover:bg-gray-50 cursor-pointer"
                            onClick={() => onProductClick?.(product)}
                        >
                            <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{product.name}</td>
                            <td className="py-4 px-4 text-[#525866] text-sm">{product.category}</td>
                            <td className="py-4 px-4 text-[#0A0D14] text-sm">{product.price}</td>
                            <td className="py-4 px-4 w-[250px]">
                                <div className="flex flex-col gap-1.5 w-full">
                                    <div className="flex justify-between items-center w-full">
                                        <span className="text-[#0A0D14] text-sm font-medium">{product.stock} units left</span>
                                        <span className={`text-[10px] ${product.stockStatus === 'Critical' ? 'text-[#D82C2C]' :
                                            product.stockStatus === 'Low' ? 'text-[#FD5F08]' :
                                                'text-[#525866]'
                                            }`}>
                                            {product.stockStatus}
                                        </span>
                                    </div>
                                    <div className="w-[180px] h-1.5 bg-[#F0F2F5] rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${product.stockStatus === 'Critical' ? 'bg-[#D82C2C]' :
                                                product.stockStatus === 'Low' ? 'bg-[#FD5F08]' :
                                                    'bg-[#38C793]'
                                                }`}
                                            style={{ width: product.stockStatus === 'Normal' ? '80%' : product.stockStatus === 'Low' ? '40%' : '15%' }} // Mock widths based on status
                                        ></div>
                                    </div>
                                </div>
                            </td>
                            <td className="py-4 px-4 text-[#0A0D14] text-sm font-medium">{product.total}</td>
                            <td className="py-4 px-4 text-right">
                                <VerticalDotsIcon />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
