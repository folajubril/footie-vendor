import Input from '../General/Input';

const nigerianBanks = [
    'Access Bank', 'Citibank', 'Ecobank', 'Fidelity Bank', 'First Bank of Nigeria',
    'First City Monument Bank (FCMB)', 'Globus Bank', 'Guaranty Trust Bank (GTBank)',
    'Heritage Bank', 'Keystone Bank', 'Polaris Bank', 'Providus Bank', 'Stanbic IBTC Bank',
    'Standard Chartered Bank', 'Sterling Bank', 'SunTrust Bank', 'Titan Trust Bank',
    'Union Bank', 'United Bank for Africa (UBA)', 'Unity Bank', 'Wema Bank', 'Zenith Bank'
];

interface PaymentInfoProps {
    formData: any;
    setFormData: (data: any) => void;
}

export default function PaymentInfo({ formData, setFormData }: PaymentInfoProps) {
    const banks = formData.payment?.banks || [{ bank: '', accountName: '', accountNumber: '' }];

    const updateBankField = (index: number, field: string, value: string) => {
        const updatedBanks = [...banks];
        updatedBanks[index] = { ...updatedBanks[index], [field]: value };
        setFormData((prev: any) => ({
            ...prev,
            payment: { ...prev.payment, banks: updatedBanks }
        }));
    };

    const addAnotherBank = () => {
        setFormData((prev: any) => ({
            ...prev,
            payment: { ...prev.payment, banks: [...banks, { bank: '', accountName: '', accountNumber: '' }] }
        }));
    };

    const removeBank = (index: number) => {
        if (banks.length > 1) {
            const updatedBanks = banks.filter((_: any, i: number) => i !== index);
            setFormData((prev: any) => ({
                ...prev,
                payment: { ...prev.payment, banks: updatedBanks }
            }));
        }
    };

    return (
        <>
            <p className='text-[#5C5C5C] font-medium text-[14px] mb-6'>PAYMENT METHOD</p>
            {banks.map((bankData: any, index: number) => (
                <div key={index} className='flex flex-col md:flex-row gap-6 mb-6 items-end'>
                    <div className='flex flex-col w-full md:w-[33.33%]'>
                        <p className='text-[14px] font-medium text-[#0A0D14]'>Bank <span className='text-[#335CFF]'>*</span></p>
                        <select
                            value={bankData.bank}
                            onChange={(e) => updateBankField(index, 'bank', e.target.value)}
                            className='mt-0.5 w-full h-10 bg-white border border-[#E2E4E9] rounded-[10px] pl-3 pr-3 text-[14px] text-[#0A0D14]'
                        >
                            <option value="">Select bank</option>
                            {nigerianBanks.map(bank => (
                                <option key={bank} value={bank}>{bank}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col w-full md:w-[33.33%]'>
                        <p className='text-[14px] font-medium text-[#0A0D14]'>Account Name <span className='text-[#335CFF]'>*</span></p>
                        <Input
                            value={bankData.accountName}
                            onChange={(e) => updateBankField(index, 'accountName', e.target.value)}
                            placeholder='Enter account name'
                            className='mt-0.5'
                        />
                    </div>
                    <div className='flex flex-col w-full md:w-[33.33%]'>
                        <p className='text-[14px] font-medium text-[#0A0D14]'>Account Number <span className='text-[#335CFF]'>*</span></p>
                        <Input
                            value={bankData.accountNumber}
                            onChange={(e) => updateBankField(index, 'accountNumber', e.target.value)}
                            placeholder='Enter account number'
                            className='mt-0.5'
                        />
                    </div>
                    {banks.length > 1 && (
                        <button
                            onClick={() => removeBank(index)}
                            className='h-10 w-10 flex items-center justify-center text-[#5C5C5C] hover:text-[#0A0D14] cursor-pointer self-end md:self-auto'
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    )}
                </div>
            ))}
            <button
                onClick={addAnotherBank}
                className='w-[135px] cursor-pointer h-10 rounded-[10px] border border-[#EBEBEB] bg-white shadow-[0px_1px_2px_0px_#0A0D1408] flex items-center justify-center gap-1 p-2.5 text-[14px] text-[#0A0D14]'
            >
                <span className='text-[20px] leading-none'>+</span> Add another
            </button>
        </>
    );
}
