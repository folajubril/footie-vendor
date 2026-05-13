import React, { useState } from 'react';
import Image from 'next/image';

interface ProductPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: {
        name: string;
        description: string;
        price: string;
        vendor?: string;
        category?: string;
        colors?: string[];
        sizes?: string[];
        images?: string[];
    };
}

export default function ProductPreviewModal({ isOpen, onClose, product }: ProductPreviewModalProps) {
    const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || 'White');
    const [selectedSize, setSelectedSize] = useState('41');
    const [sizeSystem, setSizeSystem] = useState<'UK' | 'US' | 'EU'>('UK');
    const [quantity, setQuantity] = useState(2);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    if (!isOpen) return null;

    // Default colors if not provided
    const colors = product.colors || ['White', 'Blue', 'Brown', 'Black', 'Suede Brown'];

    // Default sizes based on size system
    const sizes = {
        UK: ['41', '42', '43', '44', '45'],
        US: ['8', '9', '10', '11', '12'],
        EU: ['41', '42', '43', '44', '45']
    };

    const handleQuantityChange = (delta: number) => {
        const newQuantity = quantity + delta;
        if (newQuantity >= 1) {
            setQuantity(newQuantity);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />

            {/* Modal */}
            <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-[#E2E4E9]">
                    <div className="flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke="#0A0D14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10 6V10L13 13" stroke="#0A0D14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <h2 className="text-[#0A0D14] text-lg font-semibold">Product Overview</h2>
                    </div>
                    <button onClick={onClose} className="text-[#525866] hover:text-[#0A0D14] p-1">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Left: Image Gallery */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="w-full aspect-square bg-[#F6F8FA] rounded-xl overflow-hidden flex items-center justify-center">
                                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M60 110C87.6142 110 110 87.6142 110 60C110 32.3858 87.6142 10 60 10C32.3858 10 10 32.3858 10 60C10 87.6142 32.3858 110 60 110Z" fill="#E2E4E9" />
                                        <path d="M60 80C71.0457 80 80 71.0457 80 60C80 48.9543 71.0457 40 60 40C48.9543 40 40 48.9543 40 60C40 71.0457 48.9543 80 60 80Z" fill="#525866" />
                                    </svg>
                                </div>
                            </div>

                            {/* Thumbnail Images */}
                            <div className="flex gap-3">
                                {[0, 1].map((index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImageIndex(index)}
                                        className={`w-20 h-20 bg-[#F6F8FA] rounded-lg overflow-hidden border-2 ${selectedImageIndex === index ? 'border-[#365903]' : 'border-transparent'
                                            } hover:border-[#365903]/50 transition-colors`}
                                    >
                                        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Right: Product Details */}
                        <div className="space-y-4">
                            {/* Product Name */}
                            <div>
                                <h3 className="text-[#0A0D14] text-2xl font-semibold mb-1">{product.name}</h3>
                                <p className="text-[#525866] text-sm">{product.category || 'Trail Blazer'}</p>
                                <p className="text-[#525866] text-sm">
                                    By <span className="text-[#0A0D14] underline">{product.vendor || 'Reliance Shoe Arena'}</span>
                                </p>
                            </div>

                            {/* Price */}
                            <div className="text-[#0A0D14] text-2xl font-bold">{product.price}</div>

                            {/* Description */}
                            <p className="text-[#525866] text-sm leading-relaxed">
                                {product.description || 'Slip into all-day comfort with a timeless silhouette. Designed for everyday wear, these sneakers blend style, simplicity, and serious comfort — no break-in needed.'}
                            </p>

                            {/* Color Selection */}
                            <div className="space-y-2">
                                <label className="text-[#0A0D14] text-sm font-medium">
                                    Color: <span className="text-[#525866] font-normal">{selectedColor}</span>
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {colors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedColor === color
                                                    ? 'bg-[#0A0D14] text-white'
                                                    : 'bg-[#F6F8FA] text-[#0A0D14] hover:bg-[#E2E4E9]'
                                                }`}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Size Selection */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-[#0A0D14] text-sm font-medium">Size:</label>
                                    <div className="flex gap-1 bg-[#F6F8FA] p-1 rounded-lg">
                                        {(['UK', 'US', 'EU'] as const).map((system) => (
                                            <button
                                                key={system}
                                                onClick={() => setSizeSystem(system)}
                                                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${sizeSystem === system
                                                        ? 'bg-white text-[#0A0D14] shadow-sm'
                                                        : 'text-[#525866] hover:text-[#0A0D14]'
                                                    }`}
                                            >
                                                {system}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {sizes[sizeSystem].map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedSize === size
                                                    ? 'bg-[#0A0D14] text-white'
                                                    : 'bg-[#F6F8FA] text-[#0A0D14] hover:bg-[#E2E4E9]'
                                                }`}
                                        >
                                            {size}
                                            {size === '45' && (
                                                <span className="absolute -top-1 -right-1 bg-[#D82C2C] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                                                    Sold out
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity Selector */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between border border-[#E2E4E9] rounded-xl p-1 max-w-[140px]">
                                    <button
                                        onClick={() => handleQuantityChange(-1)}
                                        className="w-10 h-10 flex items-center justify-center text-[#525866] hover:text-[#0A0D14] hover:bg-[#F6F8FA] rounded-lg transition-colors"
                                    >
                                        −
                                    </button>
                                    <span className="text-[#0A0D14] font-medium min-w-[40px] text-center">{quantity}</span>
                                    <button
                                        onClick={() => handleQuantityChange(1)}
                                        className="w-10 h-10 flex items-center justify-center text-[#525866] hover:text-[#0A0D14] hover:bg-[#F6F8FA] rounded-lg transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Add to Cart Button */}
                            <button className="w-full py-3 bg-[#9CAF88] hover:bg-[#8a9e78] text-white font-medium rounded-xl transition-colors">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
