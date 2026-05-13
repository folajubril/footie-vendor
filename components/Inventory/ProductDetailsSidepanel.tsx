import React from 'react';
import Image from 'next/image';
import Button from '../General/Button';

interface ProductVariation {
    variant: string;
    quantity: number;
    unitPrice: string;
}

interface ProductDetailsProps {
    isOpen: boolean;
    onClose: () => void;
    product: {
        name: string;
        category: string;
        description?: string;
        images?: string[];
        lowStockThreshold?: number;
        variations?: ProductVariation[];
    } | null;
}

export default function ProductDetailsSidepanel({ isOpen, onClose, product }: ProductDetailsProps) {
    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/20" onClick={onClose} />

            {/* Panel */}
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-[#E2E4E9]">
                    <div className="flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="3" width="14" height="14" rx="2" stroke="#0A0D14" strokeWidth="1.5" />
                            <path d="M3 8H17" stroke="#0A0D14" strokeWidth="1.5" />
                            <path d="M10 8V17" stroke="#0A0D14" strokeWidth="1.5" />
                        </svg>
                        <h2 className="text-[#0A0D14] text-base font-semibold">Product Details</h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-1.5 text-[#525866] text-sm font-normal hover:text-[#0A0D14]">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.333 2.00004C11.5081 1.82494 11.716 1.68605 11.9447 1.59129C12.1735 1.49653 12.4187 1.44775 12.6663 1.44775C12.914 1.44775 13.1592 1.49653 13.3879 1.59129C13.6167 1.68605 13.8246 1.82494 13.9997 2.00004C14.1748 2.17513 14.3137 2.383 14.4084 2.61178C14.5032 2.84055 14.552 3.08575 14.552 3.33337C14.552 3.58099 14.5032 3.82619 14.4084 4.05497C14.3137 4.28374 14.1748 4.49161 13.9997 4.66671L5.33301 13.3334L1.66634 14.3334L2.66634 10.6667L11.333 2.00004Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Edit Product
                        </button>
                        <button onClick={onClose} className="text-[#525866] hover:text-[#0A0D14]">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Product Name */}
                    <div className="space-y-1.5">
                        <label className="text-[#525866] text-xs font-medium uppercase tracking-wide">Product Name</label>
                        <h3 className="text-[#0A0D14] text-lg font-semibold">{product.name}</h3>
                    </div>

                    {/* Category */}
                    <div className="space-y-1.5">
                        <label className="text-[#525866] text-xs font-medium uppercase tracking-wide">Category</label>
                        <span className="inline-block px-3 py-1.5 bg-[#E8F5E9] text-[#2E7D32] text-sm font-medium rounded-lg">
                            {product.category}
                        </span>
                    </div>

                    {/* Description */}
                    {product.description && (
                        <div className="space-y-1.5">
                            <label className="text-[#525866] text-xs font-medium uppercase tracking-wide">Description</label>
                            <p className="text-[#0A0D14] text-sm leading-relaxed">{product.description}</p>
                        </div>
                    )}

                    {/* Product Images */}
                    {product.images && product.images.length > 0 && (
                        <div className="space-y-2">
                            <label className="text-[#525866] text-xs font-medium uppercase tracking-wide">Product Images</label>
                            <div className="flex gap-3 flex-wrap">
                                {product.images.map((image, idx) => (
                                    <div key={idx} className="w-32 h-32 bg-[#F6F8FA] rounded-lg border border-[#E2E4E9] overflow-hidden">
                                        <Image
                                            src={image}
                                            alt={`${product.name} ${idx + 1}`}
                                            width={128}
                                            height={128}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Low Stock Threshold */}
                    {product.lowStockThreshold !== undefined && (
                        <div className="space-y-1.5">
                            <label className="text-[#525866] text-xs font-medium uppercase tracking-wide">Low Stock Threshold</label>
                            <div className="flex items-center gap-2">
                                <span className="text-[#0A0D14] text-2xl font-semibold">{product.lowStockThreshold}</span>
                                <button className="text-[#525866] hover:text-[#0A0D14] p-1">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11.333 2.00004C11.5081 1.82494 11.716 1.68605 11.9447 1.59129C12.1735 1.49653 12.4187 1.44775 12.6663 1.44775C12.914 1.44775 13.1592 1.49653 13.3879 1.59129C13.6167 1.68605 13.8246 1.82494 13.9997 2.00004C14.1748 2.17513 14.3137 2.383 14.4084 2.61178C14.5032 2.84055 14.552 3.08575 14.552 3.33337C14.552 3.58099 14.5032 3.82619 14.4084 4.05497C14.3137 4.28374 14.1748 4.49161 13.9997 4.66671L5.33301 13.3334L1.66634 14.3334L2.66634 10.6667L11.333 2.00004Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Product Variations Table */}
                    {product.variations && product.variations.length > 0 && (
                        <div className="space-y-3">
                            <label className="text-[#525866] text-xs font-medium uppercase tracking-wide">Product Variation</label>
                            <div className="border border-[#E2E4E9] rounded-xl overflow-hidden">
                                {/* Table Header */}
                                <div className="grid grid-cols-3 bg-[#F6F8FA] border-b border-[#E2E4E9]">
                                    <div className="px-4 py-3 text-[#525866] text-xs font-semibold uppercase tracking-wide">Variant</div>
                                    <div className="px-4 py-3 text-[#525866] text-xs font-semibold uppercase tracking-wide">Quantity</div>
                                    <div className="px-4 py-3 text-[#525866] text-xs font-semibold uppercase tracking-wide">Unit Price</div>
                                </div>
                                {/* Table Body */}
                                <div className="bg-white">
                                    {product.variations.map((variation, idx) => (
                                        <div
                                            key={idx}
                                            className={`grid grid-cols-3 ${idx !== product.variations!.length - 1 ? 'border-b border-[#E2E4E9]' : ''}`}
                                        >
                                            <div className="px-4 py-3 text-[#0A0D14] text-sm font-medium">{variation.variant}</div>
                                            <div className="px-4 py-3 text-[#0A0D14] text-sm">{variation.quantity}</div>
                                            <div className="px-4 py-3 text-[#0A0D14] text-sm font-medium">{variation.unitPrice}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-[#E2E4E9] bg-white">
                    <button className="w-full bg-white border border-[#E2E4E9] text-[#525866] rounded-lg hover:bg-gray-50 px-6 py-3 flex items-center justify-center gap-2 text-sm font-medium">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Add Item to Inventory
                    </button>
                </div>
            </div>
        </div>
    );
}
