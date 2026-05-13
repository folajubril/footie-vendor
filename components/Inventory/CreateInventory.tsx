'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Breadcrumb from '../General/Breadcrumb';
import Input from '../General/Input/index';
import Dropdown from '../General/Dropdown';
import FileUploader from '../General/FileUploader';
import Button from '../General/Button';
import Link from 'next/link'; // For profile links if needed, or just a tags
import Image from 'next/image';
import UserImage from '@/public/userIcon.png';
import NotificationIcon from '../SVG/activeNotificationBell';
import SearchIcon from '../SVG/searchIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import InfoIcon from '../SVG/info';
import AddVariationSidepanel from './AddVariationSidepanel';
import ProductPreviewModal from './ProductPreviewModal';

import DashboardLayout from '@/components/Layouts/DashboardLayout';

interface VariationAttribute {
    name: string;
    values: string[];
}

interface VariationCombination {
    id: string;
    combination: string;
    attributes: { [key: string]: string };
    unitPrice: string;
    quantity: string;
}

const CreateInventory = () => {
    const router = useRouter();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [formData, setFormData] = useState({
        productName: 'Oxford Primknit',
        description: 'A premium handcrafted Oxford Boot made with 100% genuine leather. Designed for comfort and durability. Perfect for formal and casual wear.',
        collection: 'boots',
        unitPrice: '₦25,000',
        quantity: '50',
        media: null as File | null,
        hasVariations: true
    });
    const [showVariationPanel, setShowVariationPanel] = useState(false);
    const [showPreviewModal, setShowPreviewModal] = useState(false);
    const [variationsData, setVariationsData] = useState<{
        attributes: VariationAttribute[];
        combinations: VariationCombination[];
    }>({ attributes: [], combinations: [] });

    const collections = [
        { label: 'Boots', value: 'boots' },
        { label: 'Sneakers', value: 'sneakers' },
        { label: 'Loafers', value: 'loafers' },
        { label: 'Sandals & Slippers', value: 'sandals' },
        { label: 'Heels', value: 'heels' },
        { label: 'Flats', value: 'flats' },
    ];

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (field === 'hasVariations' && value === true) {
            setShowVariationPanel(true);
        }
    };

    return (
        <DashboardLayout>
            <header className="bg-white mt-2 rounded-t-3xl px-6 py-4 border-b border-[#E2E4E9]">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {/* Inventory Icon if available, mimicking the design's icon before breadcrumb */}
                        {/* <InventoryIcon /> */}
                        <Breadcrumb
                            items={[
                                { label: 'Inventory', href: '/inventory' },
                                { label: 'Create Inventory' }
                            ]}
                        />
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

            <div className="">
                <div className="bg-white p-5 shadow-[0_2px_4px_0_#1B1C1D0A]">
                    <div className="flex flex-col items-center">
                        <div className="text-center mb-8 max-w-md">
                            <h1 className="text-[#0A0D14] text-[20px] font-semibold mb-2">Create Inventory</h1>
                            <p className="text-[#525866] text-sm">
                                Fill in the information below to add this item to your inventory
                            </p>
                        </div>

                        <div className="w-full max-w-2xl space-y-6">
                            {/* Product Name */}
                            <div className="space-y-1.5">
                                <label className="text-[#0A0D14] text-sm font-medium">Product Name</label>
                                <div className="relative">
                                    <Input
                                        placeholder="eg. Nike Air Max"
                                        value={formData.productName}
                                        onChange={(e) => handleChange('productName', e.target.value)}
                                    />
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#868C98]">
                                        <InfoIcon width="16" height="16" />
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-1.5">
                                <label className="text-[#0A0D14] text-sm font-medium">Description</label>
                                <div className="relative">
                                    <textarea
                                        className="w-full h-32 p-3 bg-white border border-[#E2E4E9] rounded-[10px] shadow-sm text-sm placeholder:text-[#868C98] focus:outline-none focus:border-[#365903] resize-none"
                                        placeholder="A brief information about your product"
                                        value={formData.description}
                                        onChange={(e) => handleChange('description', e.target.value)}
                                        maxLength={200}
                                    />
                                    <span className="absolute bottom-3 right-3 text-[#A3A3A3] text-xs">
                                        {formData.description.length}/200
                                    </span>
                                </div>
                            </div>

                            {/* Collection */}
                            <div className="space-y-1.5">
                                <label className="text-[#0A0D14] text-sm font-medium flex gap-0.5">
                                    Collection <span className="text-[#3F8CFF]">*</span>
                                </label>
                                <Dropdown
                                    placeholder="Choose a collection"
                                    options={collections}
                                    value={formData.collection}
                                    onChange={(val) => handleChange('collection', val)}
                                />
                            </div>

                            {/* File Uploader */}
                            <div className="py-2">
                                <FileUploader
                                    label=""
                                    onFileSelect={(file) => handleChange('media', file)}
                                    onFileRemove={() => handleChange('media', null)}
                                    file={formData.media}
                                />
                            </div>

                            {/* Variations */}
                            <div className="space-y-1.5">
                                <label className="text-[#0A0D14] text-sm font-medium flex gap-0.5">
                                    Does this product have variations eg Color, Size etc <span className="text-[#3F8CFF]">*</span>
                                </label>
                                <div className="flex flex-col gap-2 mt-2">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${!formData.hasVariations ? 'border-[#365903]' : 'border-[#E2E4E9]'}`}>
                                            {!formData.hasVariations && <div className="w-2.5 h-2.5 rounded-full bg-[#365903]" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name="variations"
                                            className="hidden"
                                            checked={!formData.hasVariations}
                                            onChange={() => handleChange('hasVariations', false)}
                                        />
                                        <span className="text-[#0A0D14] text-sm font-medium">No, it does not have variations</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${formData.hasVariations ? 'border-[#365903]' : 'border-[#E2E4E9]'}`}>
                                            {formData.hasVariations && <div className="w-2.5 h-2.5 rounded-full bg-[#365903]" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name="variations"
                                            className="hidden"
                                            checked={formData.hasVariations}
                                            onChange={() => handleChange('hasVariations', true)}
                                        />
                                        <span className={`text-sm ${formData.hasVariations ? 'text-[#0A0D14] font-medium' : 'text-[#525866]'}`}>Yes, It has variations</span>
                                    </label>
                                </div>

                                {/* Display added variations */}
                                {formData.hasVariations && (
                                    <div className="mt-4 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-[#0A0D14] text-sm font-semibold">Product Variations</h4>
                                            <button
                                                onClick={() => setShowVariationPanel(true)}
                                                className="text-[#365903] text-xs font-medium underline hover:text-[#2b4602]"
                                            >
                                                Edit Variations
                                            </button>
                                        </div>

                                        {/* Display Attributes */}
                                        {variationsData.attributes.length > 0 && (
                                            <div className="p-4 bg-[#F6F8FA] rounded-xl border border-[#E2E4E9] space-y-3">
                                                {variationsData.attributes.map((attr, idx) => (
                                                    <div key={idx} className="space-y-2">
                                                        <label className="text-[#525866] text-xs font-medium">{attr.name}</label>
                                                        <div className="flex flex-wrap gap-2">
                                                            {attr.values.map((val, i) => (
                                                                <span key={i} className="px-3 py-1.5 bg-white border border-[#E2E4E9] rounded-lg text-[#0A0D14] text-sm">
                                                                    {val}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Display Combinations */}
                                        {variationsData.combinations.length > 0 && (
                                            <div className="space-y-3">
                                                {variationsData.combinations.map((combo) => (
                                                    <div key={combo.id} className="p-4 bg-[#F6F8FA] rounded-xl border border-[#E2E4E9]">
                                                        <div className="flex justify-between items-start mb-3">
                                                            <div>
                                                                <p className="text-[#0A0D14] text-sm font-medium">
                                                                    {Object.entries(combo.attributes).map(([key], idx) => (
                                                                        <span key={key}>
                                                                            {idx > 0 && ' '}
                                                                            {key}
                                                                        </span>
                                                                    ))}
                                                                </p>
                                                                <p className="text-[#525866] text-sm mt-0.5">{combo.combination}</p>
                                                            </div>
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-3">
                                                            <div>
                                                                <label className="text-[#525866] text-xs font-medium">Unit Price</label>
                                                                <p className="text-[#0A0D14] text-sm font-medium mt-1">{combo.unitPrice || '—'}</p>
                                                            </div>
                                                            <div>
                                                                <label className="text-[#525866] text-xs font-medium">Quantity</label>
                                                                <p className="text-[#0A0D14] text-sm font-medium mt-1">{combo.quantity || '—'}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Unit Price */}
                                <div className="space-y-1.5">
                                    <label className="text-[#0A0D14] text-sm font-medium flex gap-0.5">
                                        Unit Price (Naira) <span className="text-[#3F8CFF]">*</span>
                                    </label>
                                    <Input
                                        placeholder="Enter Amount"
                                        value={formData.unitPrice}
                                        onChange={(e) => handleChange('unitPrice', e.target.value)}
                                    />
                                </div>

                                {/* Quantity */}
                                <div className="space-y-1.5">
                                    <label className="text-[#0A0D14] text-sm font-medium flex gap-0.5">
                                        Quantity <span className="text-[#3F8CFF]">*</span>
                                    </label>
                                    <Input
                                        placeholder="Enter Qty"
                                        value={formData.quantity}
                                        onChange={(e) => handleChange('quantity', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-between items-center mt-6">
                    <Button
                        variant="neutral"
                        className="bg-white border border-[#E2E4E9] text-[#0A0D14] hover:bg-gray-50 px-6 py-2.5 rounded-xl"
                        onClick={() => router.back()}
                    >
                        Discard
                    </Button>
                    <div className="flex gap-3">
                        <Button
                            variant="neutral"
                            className="bg-[#F0F2F5] text-[#0A0D14] hover:bg-gray-200 px-6 py-2.5 rounded-xl"
                            onClick={() => setShowPreviewModal(true)}
                        >
                            Preview Product
                        </Button>
                        <Button
                            variant="primary"
                            className="bg-[#365903] text-white hover:bg-[#2b4602] px-6 py-2.5 rounded-xl"
                        >
                            Add Product
                        </Button>
                    </div>
                </div>
            </div>

            <AddVariationSidepanel
                isOpen={showVariationPanel}
                onClose={() => setShowVariationPanel(false)}
                onSave={(data) => {
                    setVariationsData(data);
                    setShowVariationPanel(false);
                }}
            />

            <ProductPreviewModal
                isOpen={showPreviewModal}
                onClose={() => setShowPreviewModal(false)}
                product={{
                    name: formData.productName,
                    description: formData.description,
                    price: formData.unitPrice,
                    category: collections.find(c => c.value === formData.collection)?.label || formData.collection,
                    vendor: 'Reliance Shoe Arena',
                    colors: ['Suede Brown', 'Black', 'Blue'],
                    sizes: ['S', 'M', 'L', 'XL']
                }}
            />
        </DashboardLayout>
    );
};

export default CreateInventory;
