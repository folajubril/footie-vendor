'use client';

import { useState } from 'react';
import Input from '../General/Input';

const ShippingInfo = ({ formData, setFormData }: { formData: any; setFormData: (data: any) => void }) => {
    const [sameAsBusinessAddressShipping, setSameAsBusinessAddressShipping] = useState(false);
    const [sameAsBusinessAddressReturn, setSameAsBusinessAddressReturn] = useState(false);

    const nigerianStates = [
        'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
        'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo',
        'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
        'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba',
        'Yobe', 'Zamfara'
    ];

    const updateShippingField = (field: string, value: string) => {
        setFormData({ ...formData, shipping: { ...formData.shipping, [field]: value } });
    };

    const updateReturnField = (field: string, value: string) => {
        setFormData({ ...formData, return: { ...formData.return, [field]: value } });
    };

    return (
        <>
            <p className='text-[#5C5C5C] font-medium text-[14px]'>SHIPPING ADDRESS</p>


            <div className='flex flex-col md:flex-row gap-6 mt-6'>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>Country</p>
                    <select
                        disabled
                        value="Nigeria"
                        className='mt-0.5 w-full h-10 bg-[#F6F8FA] border border-[#E2E4E9] rounded-[10px] pl-3 pr-3 text-[14px] text-[#868C98] cursor-not-allowed'
                    >
                        <option value="Nigeria">Nigeria</option>
                    </select>
                </div>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>State</p>
                    <select
                        value={formData.shipping?.state || ''}
                        onChange={(e) => updateShippingField('state', e.target.value)}
                        className='mt-0.5 w-full h-10 bg-white border border-[#E2E4E9] rounded-[10px] pl-3 pr-3 text-[14px] text-[#0A0D14] focus:outline-none focus:border-[#365903]'
                    >
                        <option value="">Select state</option>
                        {nigerianStates.map((state) => (
                            <option key={state} value={state}>{state}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className='flex flex-col md:flex-row gap-6 mt-6'>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>City</p>
                    <Input
                        value={formData.shipping?.city || ''}
                        onChange={(e) => updateShippingField('city', e.target.value)}
                        placeholder='Enter city'
                        className='mt-0.5'
                    />
                </div>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>Zip Code <span className='text-[#525866] font-normal text-[14px]'>(Optional)</span></p>
                    <Input
                        value={formData.shipping?.zipCode || ''}
                        onChange={(e) => updateShippingField('zipCode', e.target.value)}
                        placeholder='Enter Zipcode'
                        className='mt-0.5'
                    />
                </div>
            </div>
            <div className='flex items-center gap-2 mt-6'>
                <label className='relative inline-flex items-center cursor-pointer'>
                    <input
                        type='checkbox'
                        checked={sameAsBusinessAddressShipping}
                        onChange={(e) => setSameAsBusinessAddressShipping(e.target.checked)}
                        className='sr-only peer'
                    />
                    <div className="w-7 h-4 bg-[#EBEBEB] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-[12px] rtl:peer-checked:after:-translate-x-[12px] peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-[#EBEBEB] after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#365903]"></div>
                </label>
                <span className='text-[14px] font-medium text-[#0A0D14]'>Same with my business address</span>
            </div>
            <div className='flex flex-col md:flex-row gap-6 mt-6'>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='text-[14px] font-medium text-[#0A0D14]'>Address 1</p>
                    <textarea
                        value={formData.shipping?.address1 || ''}
                        onChange={(e) => updateShippingField('address1', e.target.value)}
                        placeholder='Enter address'
                        className='mt-0.5 w-full h-[94px] text-[14px] font-normal rounded-[12px] border border-[#D1D1D1] pt-2.5 pr-2.5 pb-2.5 pl-3 gap-2'
                    />
                </div>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='text-[14px] font-medium text-[#0A0D14]'>Address 2</p>
                    <textarea
                        value={formData.shipping?.address2 || ''}
                        onChange={(e) => updateShippingField('address2', e.target.value)}
                        placeholder='Enter address'
                        className='mt-0.5 w-full h-[94px] text-[14px] font-normal rounded-[12px] border border-[#D1D1D1] pt-2.5 pr-2.5 pb-2.5 pl-3 gap-2'
                    />
                </div>
            </div>

            <hr className='text-[#EBEBEB] my-6 w-full h-px' />
            <p className='text-[#5C5C5C] font-medium text-[14px]'>RETURN ADDRESS</p>

            <div className='flex flex-col md:flex-row gap-6 mt-6'>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>Country</p>
                    <select
                        disabled
                        value="Nigeria"
                        className='mt-0.5 w-full h-10 bg-[#F6F8FA] border border-[#E2E4E9] rounded-[10px] pl-3 pr-3 text-[14px] text-[#868C98] cursor-not-allowed'
                    >
                        <option value="Nigeria">Nigeria</option>
                    </select>
                </div>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>State</p>
                    <select
                        value={formData.return?.state || ''}
                        onChange={(e) => updateReturnField('state', e.target.value)}
                        className='mt-0.5 w-full h-10 bg-white border border-[#E2E4E9] rounded-[10px] pl-3 pr-3 text-[14px] text-[#0A0D14] focus:outline-none focus:border-[#365903]'
                    >
                        <option value="">Select state</option>
                        {nigerianStates.map((state) => (
                            <option key={state} value={state}>{state}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className='flex flex-col md:flex-row gap-6 mt-6'>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>City</p>
                    <Input
                        value={formData.return?.city || ''}
                        onChange={(e) => updateReturnField('city', e.target.value)}
                        placeholder='Enter city'
                        className='mt-0.5'
                    />
                </div>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>Zip Code</p>
                    <Input
                        value={formData.return?.zipCode || ''}
                        onChange={(e) => updateReturnField('zipCode', e.target.value)}
                        placeholder='Enter Zipcode'
                        className='mt-0.5'
                    />
                </div>
            </div>
            <div className='flex items-center gap-2 mt-6'>
                <label className='relative inline-flex items-center cursor-pointer'>
                    <input
                        type='checkbox'
                        checked={sameAsBusinessAddressReturn}
                        onChange={(e) => setSameAsBusinessAddressReturn(e.target.checked)}
                        className='sr-only peer'
                    />
                    <div className="w-7 h-4 bg-[#EBEBEB] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-[12px] rtl:peer-checked:after:-translate-x-[12px] peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-[#EBEBEB] after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#365903]"></div>
                </label>
                <span className='text-[14px] font-medium text-[#0A0D14]'>Same with my business address</span>
            </div>
            <div className='flex flex-col md:flex-row gap-6 mt-6'>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='text-[14px] font-medium text-[#0A0D14]'>Address 1</p>
                    <textarea
                        value={formData.return?.address1 || ''}
                        onChange={(e) => updateReturnField('address1', e.target.value)}
                        placeholder='Enter address'
                        className='mt-0.5 w-full h-[94px] text-[14px] font-normal rounded-[12px] border border-[#D1D1D1] pt-2.5 pr-2.5 pb-2.5 pl-3 gap-2'
                    />
                </div>
                <div className='flex flex-col w-full md:w-[50%]'>
                    <p className='text-[14px] font-medium text-[#0A0D14]'>Address 2</p>
                    <textarea
                        value={formData.return?.address2 || ''}
                        onChange={(e) => updateReturnField('address2', e.target.value)}
                        placeholder='Enter address'
                        className='mt-0.5 w-full h-[94px] text-[14px] font-normal rounded-[12px] border border-[#D1D1D1] pt-2.5 pr-2.5 pb-2.5 pl-3 gap-2'
                    />
                </div>
            </div>
        </>
    );
};

export default ShippingInfo;
