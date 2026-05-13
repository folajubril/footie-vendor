import React, { useState, useEffect } from 'react';
import Button from '../General/Button';
import Input from '../General/Input';
import TrashIcon from '../SVG/TrashIcon';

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

interface AddVariationSidepanelProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: { attributes: VariationAttribute[], combinations: VariationCombination[] }) => void;
}

export default function AddVariationSidepanel({ isOpen, onClose, onSave }: AddVariationSidepanelProps) {
    const [attributes, setAttributes] = useState<VariationAttribute[]>([
        { name: 'Color', values: ['Suede Brown', 'Green', 'Blue'] }
    ]);
    const [attributeName, setAttributeName] = useState('Size');
    const [tagInput, setTagInput] = useState('');
    const [tags, setTags] = useState<string[]>(['M', 'L', 'XL', 'XXL']);
    const [combinations, setCombinations] = useState<VariationCombination[]>([]);

    // Generate all combinations when attributes change
    useEffect(() => {
        if (attributes.length === 0) {
            setCombinations([]);
            return;
        }

        const generateCombinations = (attrs: VariationAttribute[]): VariationCombination[] => {
            if (attrs.length === 0) return [];
            if (attrs.length === 1) {
                return attrs[0].values.map((value, idx) => ({
                    id: `${attrs[0].name}-${idx}`,
                    combination: value.toUpperCase(),
                    attributes: { [attrs[0].name]: value },
                    unitPrice: '',
                    quantity: ''
                }));
            }

            // Cartesian product of all attribute values
            const result: VariationCombination[] = [];
            const generate = (current: { [key: string]: string }, index: number) => {
                if (index === attrs.length) {
                    const combinationText = Object.entries(current)
                        .map(([_, value]) => value.toUpperCase())
                        .join(' • ');
                    const id = Object.entries(current)
                        .map(([key, value]) => `${key}-${value}`)
                        .join('-');
                    result.push({
                        id,
                        combination: combinationText,
                        attributes: { ...current },
                        unitPrice: '',
                        quantity: ''
                    });
                    return;
                }

                const attr = attrs[index];
                for (const value of attr.values) {
                    generate({ ...current, [attr.name]: value }, index + 1);
                }
            };

            generate({}, 0);
            return result;
        };

        setCombinations(generateCombinations(attributes));
    }, [attributes]);

    if (!isOpen) return null;

    const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            if (tagInput.trim()) {
                setTags([...tags, tagInput.trim()]);
                setTagInput('');
            }
        }
    };

    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const removeAttribute = (index: number) => {
        setAttributes(attributes.filter((_, i) => i !== index));
    };

    const handleAddMoreVariation = () => {
        if (attributeName.trim() && tags.length > 0) {
            setAttributes([...attributes, { name: attributeName, values: tags }]);
            setAttributeName('');
            setTags([]);
        }
    };

    const updateCombination = (id: string, field: 'unitPrice' | 'quantity', value: string) => {
        setCombinations(combinations.map(c =>
            c.id === id ? { ...c, [field]: value } : c
        ));
    };

    const deleteCombination = (id: string) => {
        setCombinations(combinations.filter(c => c.id !== id));
    };

    const handleSave = () => {
        onSave({ attributes, combinations });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/20" onClick={onClose} />

            {/* Panel */}
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-[#E2E4E9]">
                    <h2 className="text-[#0A0D14] text-lg font-semibold">Add Product Variation</h2>
                    <button onClick={onClose} className="text-[#525866] hover:text-[#0A0D14]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Existing Attributes */}
                    {attributes.map((attr, idx) => (
                        <div key={idx} className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-[#0A0D14] text-sm font-medium">{attr.name}</label>
                                <div className="flex gap-2">
                                    <button onClick={() => removeAttribute(idx)} className="text-[#D82C2C] hover:text-[#b82424] p-1">
                                        <TrashIcon width="16" height="16" />
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {attr.values.map((val, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-[#F6F8FA] border border-[#E2E4E9] rounded-lg text-[#525866] text-sm">
                                        {val}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* New Attribute Form */}
                    <div className="space-y-4 pt-4 border-t border-[#E2E4E9]">
                        <div className="space-y-1.5">
                            <label className="text-[#0A0D14] text-sm font-medium flex gap-0.5">
                                Attribute Name <span className="text-[#3F8CFF]">*</span>
                            </label>
                            <Input
                                placeholder="e.g Size"
                                value={attributeName}
                                onChange={(e) => setAttributeName(e.target.value)}
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[#0A0D14] text-sm font-medium flex gap-0.5">
                                Tag Input <span className="text-[#3F8CFF]">*</span>
                            </label>
                            <div className="w-full min-h-[44px] bg-white border border-[#E2E4E9] rounded-[10px] shadow-[0px_1px_2px_0px_#E4E5E73D] px-3 py-2 flex flex-wrap gap-2 focus-within:border-[#365903] focus-within:ring-1 focus-within:ring-[#365903]">
                                {tags.map((tag, idx) => (
                                    <div key={idx} className="flex items-center gap-1.5 bg-[#F0F2F5] border border-[#E2E4E9] px-3 py-1.5 rounded-lg text-sm text-[#0A0D14] font-medium">
                                        {tag}
                                        <button onClick={() => removeTag(tag)} className="text-[#868C98] hover:text-[#0A0D14] ml-1 text-base leading-none">×</button>
                                    </div>
                                ))}
                                <input
                                    className="flex-1 min-w-[60px] bg-transparent outline-none text-sm h-full py-1"
                                    placeholder={tags.length === 0 ? "Enter options..." : ""}
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    onKeyDown={handleAddTag}
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleAddMoreVariation}
                            className="text-[#365903] text-sm font-medium underline hover:text-[#2b4602]"
                        >
                            Add More Variation
                        </button>
                    </div>

                    {/* Combinations List */}
                    {combinations.length > 0 && (
                        <div className="space-y-4 pt-4 border-t border-[#E2E4E9]">
                            <h3 className="text-[#0A0D14] text-sm font-semibold">Variation Combinations</h3>
                            {combinations.map((combo) => (
                                <div key={combo.id} className="space-y-3 p-4 bg-[#F6F8FA] rounded-xl border border-[#E2E4E9]">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-[#0A0D14] text-sm font-medium">
                                                {Object.entries(combo.attributes).map(([key], idx) => (
                                                    <span key={key}>
                                                        {idx > 0 && ' • '}
                                                        {key}
                                                    </span>
                                                ))}
                                            </p>
                                            <p className="text-[#525866] text-sm mt-0.5">{combo.combination}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="text-[#525866] hover:text-[#0A0D14] p-1">
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M11.333 2.00004C11.5081 1.82494 11.716 1.68605 11.9447 1.59129C12.1735 1.49653 12.4187 1.44775 12.6663 1.44775C12.914 1.44775 13.1592 1.49653 13.3879 1.59129C13.6167 1.68605 13.8246 1.82494 13.9997 2.00004C14.1748 2.17513 14.3137 2.383 14.4084 2.61178C14.5032 2.84055 14.552 3.08575 14.552 3.33337C14.552 3.58099 14.5032 3.82619 14.4084 4.05497C14.3137 4.28374 14.1748 4.49161 13.9997 4.66671L5.33301 13.3334L1.66634 14.3334L2.66634 10.6667L11.333 2.00004Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </button>
                                            <button onClick={() => deleteCombination(combo.id)} className="text-[#D82C2C] hover:text-[#b82424] p-1">
                                                <TrashIcon width="16" height="16" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1">
                                            <label className="text-[#525866] text-xs font-medium">Unit Price</label>
                                            <Input
                                                placeholder="₦0"
                                                value={combo.unitPrice}
                                                onChange={(e) => updateCombination(combo.id, 'unitPrice', e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[#525866] text-xs font-medium">Quantity</label>
                                            <Input
                                                placeholder="0"
                                                value={combo.quantity}
                                                onChange={(e) => updateCombination(combo.id, 'quantity', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-[#E2E4E9] flex justify-end gap-3 bg-white">
                    <Button
                        variant="neutral"
                        onClick={onClose}
                        className="px-6 py-2.5 bg-white border border-[#E2E4E9] text-[#0A0D14] rounded-xl hover:bg-gray-50"
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleSave}
                        className="px-6 py-2.5 bg-[#365903] text-white rounded-xl hover:bg-[#2b4602]"
                    >
                        Save Changes
                    </Button>
                </div>
            </div>
        </div>
    );
}
