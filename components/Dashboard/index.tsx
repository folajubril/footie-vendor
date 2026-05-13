'use client';

import { useRouter } from 'next/dist/client/components/navigation';
import { useState } from 'react';
import DashboardLayout from '../Layouts/DashboardLayout';
import SearchIcon from '../SVG/searchIcon';
import BellIcon from '../SVG/bellIcon';
import ChevronDownNoOutline from '../SVG/chevronDownNoOutline';
import NotificationIcon from '../SVG/activeNotificationBell';
import UserImage from '@/public/userIcon.png';
import Image from 'next/image';
import HourglassImage from '@/public/hourglass.png';
import FlowerCheck from '../SVG/flowerCheck';
import FlowerCheckUnfilled from '../SVG/flowerCheckUnfilled';
import Input from '../General/Input';
import UploadIcon from '../SVG/uploadIcon';
import Button from '../General/Button';
import FileUploader from '../General/FileUploader';
import RoundedCheck from '../SVG/roundedGreenCheck';
import ShippingInfo from './ShippingInfo';
import PaymentInfo from './PaymentInfo';
import GreenCheck from '../SVG/greenCheck';
import FileIcon from '../SVG/FileIcon';
import OverviewIcon from '../SVG/overviewIcon';
import CalendarIcon from '../SVG/calendar';
import ExportIcon from '../SVG/exportIcon';
import Calendar from '../General/Calendar';
import CalendarOutlineIcon from '../SVG/calenderOutline';
import WalletIcon from '../SVG/walletIcon';
import ArrowUp from '../SVG/arrowUp';
import TagIcon from '../SVG/TagIcon';
import BoxArrowIcon from '../SVG/boxArrowDown';
import TopProducts from './TopProducts';
import RevenueChart from './RevenueChart';
import RecentOrders from './RecentOrders';

export default function Dashboard() {
    const router = useRouter();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isBusinessVerified, setIsBusinessVerified] = useState(false); // This would typically come from user data
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        business: {
            companyName: '',
            registrationNumber: '',
            taxId: '',
            vatNumber: '',
            companyAddress: '',
            country: '',
            state: '',
            city: '',
            zipCode: '',
            legalRepFirstName: '',
            legalRepLastName: '',
            cacoDocument: null as File | null,
            registrationCertificate: null as File | null,
            identificationDocument: null as File | null
        },
        shipping: {
            address1: '',
            address2: '',
            state: '',
            city: '',
            zipCode: ''
        },
        return: {
            address1: '',
            address2: '',
            state: '',
            city: '',
            zipCode: ''
        },
        payment: {
            banks: [{
                bank: '',
                accountName: '',
                accountNumber: ''
            }]
        }
    });


    const updateBusinessField = (field: string, value: string) => {
        setFormData({ ...formData, business: { ...formData.business, [field]: value } });
        if (error) setError(null);
    };

    const updateBusinessFile = (field: string, file: File | null) => {
        setFormData({ ...formData, business: { ...formData.business, [field]: file } });
        if (error) setError(null);
    };

    const validateStep = (step: number) => {
        if (step === 1) {
            const { companyName, registrationNumber, taxId, companyAddress, legalRepFirstName, legalRepLastName, country, state, city } = formData.business;
            if (!companyName || !registrationNumber || !taxId || !companyAddress || !legalRepFirstName || !legalRepLastName || !country || !state || !city) {
                return "Please fill in all required business information fields.";
            }
        }
        if (step === 2) {
            const { address1: sAddr1, city: sCity, state: sState } = formData.shipping;
            const { address1: rAddr1, city: rCity, state: rState } = formData.return;

            if (!sAddr1 || !sCity || !sState) return "Please fill in all required shipping address fields.";
            if (!rAddr1 || !rCity || !rState) return "Please fill in all required return address fields.";
        }
        if (step === 3) {
            const banks = formData.payment?.banks || [];
            if (banks.length === 0) return "Please add at least one bank account.";
            for (const bank of banks) {
                if (!bank.bank || !bank.accountName || !bank.accountNumber) {
                    return "Please complete all bank account details.";
                }
            }
        }
        return null;
    };

    const handleNext = () => {
        const validationError = validateStep(currentStep);
        if (validationError) {
            setError(validationError);
            return;
        }

        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
            setError(null);
        }
    };

    const handleBack = () => {
        setError(null);
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };



    return (
        <DashboardLayout isVerified={isBusinessVerified}>{
            !isBusinessVerified ? (
                <div className="business-verification min-h-screen bg-[#F6F8FA]">
                    <header className="bg-white mt-2 rounded-t-3xl px-4 md:px-6 py-4 border-b border-[#E2E4E9]">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                            <h1 className="text-[16px] font-medium text-[#0A0D14] text-center flex items-center gap-2 w-full md:w-auto justify-center md:justify-start">
                                <FlowerCheckUnfilled />
                                Business Verification
                            </h1>

                            <div className="w-full md:flex-1 max-w-md mx-0 md:mx-8">
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        className="w-full h-9 pl-10 pr-4 py-2 bg-[#F6F8FA] rounded-xl text-sm focus:outline-none focus:border-none"
                                    />
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                        <SearchIcon />
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-4">
                                <button className="p-2 hover:bg-[#F6F8FA] rounded-lg cursor-pointer">
                                    <NotificationIcon />
                                </button>

                                <div className="relative gap-3 flex items-center">
                                    <button
                                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                                        className="flex items-center gap-3 p-2 hover:bg-[#F6F8FA] rounded-lg cursor-pointer"
                                    >
                                        <Image src={UserImage} alt="User Icon" width={32} height={32} className='rounded-[12px]' />
                                        <span className="text-sm font-medium text-[#0A0D14] hidden md:block">Ayodele Owoetoni</span>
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
                    <div className='mt-0 bg-white rounded-b-3xl px-4 md:px-6 py-4 flex flex-col md:flex-row items-start md:items-center gap-4 justify-center overflow-x-auto'>
                        <div className='flex gap-2 w-full md:w-auto items-center'>
                            {currentStep > 1 ? (
                                <div className='h-5 w-5 flex items-center justify-center'>
                                    <RoundedCheck />
                                </div>
                            ) : (
                                <div className='rounded-full bg-[#365903] h-5 w-5 text-center text-white flex items-center justify-center shrink-0'>
                                    1
                                </div>
                            )}
                            <p className='font-normal text-[14px] whitespace-nowrap'>Business Information</p>
                        </div>
                        <div className='rotate-90 md:rotate-270 self-center hidden md:block'>
                            <ChevronDownNoOutline width='9' height='10' fill="#A3A3A3" />
                        </div>
                        {/* Mobile connector line/icon if needed, or rely on vertical stacking */}

                        <div className='flex gap-2 w-full md:w-auto items-center'>
                            {currentStep > 2 ? (
                                <div className='h-5 w-5 flex items-center justify-center'>
                                    <RoundedCheck />
                                </div>
                            ) : (
                                <div className={`rounded-full h-5 w-5 text-center flex items-center justify-center shrink-0 ${currentStep === 2 ? 'bg-[#365903] text-white' : 'bg-white border border-[#EBEBEB] text-[#5C5C5C]'
                                    }`}>
                                    2
                                </div>
                            )}
                            <p className='font-normal text-[12px] whitespace-nowrap'>Shipping/Return Information</p>
                        </div>
                        <div className='rotate-90 md:rotate-270 self-center hidden md:block'>
                            <ChevronDownNoOutline width='9' height='10' fill="#A3A3A3" />
                        </div>
                        <div className='flex gap-2 w-full md:w-auto items-center'>
                            <div className={`rounded-full h-5 w-5 text-center flex items-center justify-center shrink-0 ${currentStep === 3 ? 'bg-[#365903] text-white' : 'bg-white border border-[#EBEBEB] text-[#5C5C5C]'
                                }`}>
                                3
                            </div>
                            <p className='font-normal text-[12px] whitespace-nowrap'>Payment Method</p>
                        </div>
                    </div>

                    <div className=" bg-[#FFFFFF] flex items-center justify-center my-4 rounded-3xl">
                        <div className='w-full lg:w-[800px] self-center my-8 px-4'>
                            {currentStep === 1 && (
                                <>
                                    <p className='text-[#5C5C5C] font-medium text-[14px]'>COMPANY DETAILS</p>
                                    <div className='flex flex-col md:flex-row gap-6 mt-6'>
                                        <div className='flex flex-col w-full md:w-[50%]'>
                                            <p className='text-[14px] font-medium text-[#0A0D14]'>Company Name</p>
                                            <Input
                                                value={formData.business.companyName}
                                                onChange={(e) => updateBusinessField('companyName', e.target.value)}
                                                placeholder='Enter company name'
                                                className='mt-0.5'
                                            />
                                        </div>
                                        <div className='flex flex-col w-full md:w-[50%]'>
                                            <p className='text-[14px] font-medium text-[#0A0D14]'>Business Registration Number</p>
                                            <Input
                                                value={formData.business.registrationNumber}
                                                onChange={(e) => updateBusinessField('registrationNumber', e.target.value)}
                                                placeholder='Enter registration number'
                                                className='mt-0.5'
                                            />
                                        </div>
                                    </div>
                                    <div className='flex flex-col md:flex-row gap-6 mt-6'>
                                        <div className='flex flex-col w-full md:w-[50%]'>
                                            <p className='text-[14px] font-medium text-[#0A0D14]'>Tax Identification Number</p>
                                            <Input
                                                value={formData.business.taxId}
                                                onChange={(e) => updateBusinessField('taxId', e.target.value)}
                                                placeholder='Enter tax identification number'
                                                className='mt-0.5'
                                            />
                                        </div>
                                        <div className='flex flex-col w-full md:w-[50%]'>
                                            <p className='text-[14px] font-medium text-[#0A0D14]'>VAT Number</p>
                                            <Input
                                                value={formData.business.vatNumber}
                                                onChange={(e) => updateBusinessField('vatNumber', e.target.value)}
                                                placeholder='Enter VAT number'
                                            />
                                        </div>
                                    </div>
                                    <div className='flex flex-col gap-6 mt-6'>
                                        <div className='flex flex-col w-full'>
                                            <p className='text-[14px] font-medium text-[#0A0D14]'>CACO2 & CACO7</p>
                                            <FileUploader
                                                file={formData.business.cacoDocument}
                                                onFileSelect={(file) => updateBusinessFile('cacoDocument', file)}
                                                onFileRemove={() => updateBusinessFile('cacoDocument', null)}
                                                className='mt-0.5'
                                            />
                                        </div>
                                        <div className='flex flex-col w-full'>
                                            <p className='text-[14px] font-medium text-[#0A0D14]'>Certificate of registration</p>
                                            <FileUploader
                                                file={formData.business.registrationCertificate}
                                                onFileSelect={(file) => updateBusinessFile('registrationCertificate', file)}
                                                onFileRemove={() => updateBusinessFile('registrationCertificate', null)}
                                                className='mt-0.5'
                                            />
                                        </div>

                                    </div>
                                    <div className='flex flex-col mt-6'>
                                        <p className='text-[14px] font-medium text-[#0A0D14]'>Company Address <span className='text-[#335CFF] text-[14px] font-medium'>*</span></p>
                                        <Input
                                            value={formData.business.companyAddress}
                                            onChange={(e) => updateBusinessField('companyAddress', e.target.value)}
                                            placeholder='Enter your company address'
                                            className='min-h-[71px] w-full flex align-text-top mt-0.5'
                                        />
                                    </div>
                                    <div className='flex flex-col md:flex-row gap-6 mt-6'>
                                        <div className='flex flex-col w-full md:w-[50%]'><p className='text-[14px] font-medium text-[#0A0D14]'>Country</p>
                                            <Input
                                                value={formData.business.country}
                                                onChange={(e) => updateBusinessField('country', e.target.value)}
                                                placeholder='Enter country'
                                            />
                                        </div>
                                        <div className='flex flex-col w-full md:w-[50%]'><p className='text-[14px] font-medium text-[#0A0D14]'>State</p>
                                            <Input
                                                value={formData.business.state}
                                                onChange={(e) => updateBusinessField('state', e.target.value)}
                                                placeholder='Enter state'
                                            />
                                        </div>
                                    </div>
                                    <div className='flex flex-col md:flex-row gap-6 mt-6'>
                                        <div className='flex flex-col w-full md:w-[50%]'>
                                            <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>City</p>
                                            <Input
                                                value={formData.business.city}
                                                onChange={(e) => updateBusinessField('city', e.target.value)}
                                                placeholder='Enter city'
                                                className='mt-0.5'
                                            />
                                        </div>
                                        <div className='flex flex-col w-full md:w-[50%]'>
                                            <p className='mt-0.5 text-[14px] font-medium text-[#0A0D14]'>Zip Code <span className='text-[#525866] font-normal text-[14px]'>(Optional)</span></p>
                                            <Input
                                                value={formData.business.zipCode}
                                                onChange={(e) => updateBusinessField('zipCode', e.target.value)}
                                                placeholder='Enter zip code'
                                                className='mt-0.5'
                                            />
                                        </div>
                                    </div>
                                    <hr className='text-[#EBEBEB] my-6 w-full h-px' />
                                    <p className='text-[#5C5C5C] font-medium text-[14px]'>LEGAL REPRESENTATIVE DETAIL</p>
                                    <div className='flex flex-col md:flex-row gap-6 mt-6'>
                                        <div className='flex flex-col w-full md:w-[50%]'><p className='text-[14px] font-medium text-[#0A0D14]'>First Name</p>
                                            <Input
                                                value={formData.business.legalRepFirstName}
                                                onChange={(e) => updateBusinessField('legalRepFirstName', e.target.value)}
                                                placeholder='Enter first name'
                                            />
                                        </div>
                                        <div className='flex flex-col w-full md:w-[50%]'><p className='text-[14px] font-medium text-[#0A0D14]'>Last Name</p>
                                            <Input
                                                value={formData.business.legalRepLastName}
                                                onChange={(e) => updateBusinessField('legalRepLastName', e.target.value)}
                                                placeholder='Enter last name'
                                            />
                                        </div>
                                    </div>
                                    <div className='flex flex-col mt-6'>
                                        <p className='text-[14px] font-medium text-[#0A0D14]'>Means of Identification</p>
                                        <FileUploader
                                            file={formData.business.identificationDocument}
                                            onFileSelect={(file) => updateBusinessFile('identificationDocument', file)}
                                            onFileRemove={() => updateBusinessFile('identificationDocument', null)}
                                            className='mt-0.5'
                                        />
                                    </div>
                                </>
                            )}
                            {currentStep === 2 && <ShippingInfo formData={formData} setFormData={setFormData} />}
                            {currentStep === 3 && !isSubmitted && <PaymentInfo formData={formData} setFormData={setFormData} />}
                            {isSubmitted && (
                                <div className='flex h-full flex-col items-center justify-center gap-5 max-w-[398px] min-h-[181px] mx-auto text-center'>

                                    <GreenCheck />
                                    <div className='flex flex-col gap-5'>
                                        <p className='text-[#0A0D14] text-[16px] font-semibold'>Your store details have been submitted successfully.</p>
                                        <p className='text-[#5C5C5C] text-[14px]'>Our team will review your information and notify you once your store is approved and ready to go live.</p>
                                    </div>
                                    <button onClick={() => setIsBusinessVerified(true)} className='bg-[#365903] text-white rounded-[10px] px-6 py-2.5 text-[14px] font-medium cursor-pointer'>Go to Dashboard</button>
                                </div>
                            )}
                            {!isSubmitted && (
                                <div className='flex flex-col gap-2 mt-8 mb-4'>
                                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                                    <div className='flex gap-4 justify-center'>
                                        {currentStep > 1 && (
                                            <Button variant="neutral" onClick={handleBack} className="w-[142px] cursor-pointer gap-2 flex items-center justify-center">
                                                <div className='rotate-90'><ChevronDownNoOutline fill="#525866" /></div> Go Back
                                            </Button>
                                        )}
                                        {currentStep < 3 ? (
                                            <Button variant="primary" onClick={handleNext} className="w-[142px] cursor-pointer gap-2 flex items-center justify-center">
                                                Continue<div className='rotate-270'><ChevronDownNoOutline fill="#FFFFFF" /></div>
                                            </Button>
                                        ) : (
                                            <Button variant="primary" onClick={() => {
                                                const validationError = validateStep(3);
                                                if (validationError) {
                                                    setError(validationError);
                                                    return;
                                                }
                                                console.log('Form Data:', formData);
                                                setIsSubmitted(true);
                                            }} className="w-[142px] cursor-pointer gap-2 flex items-center justify-center">
                                                Submit
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            )}

                        </div>

                    </div>
                </div >) : (<>
                    <div className="main-dashboard min-h-screen bg-[#F6F8FA]">
                        <header className="bg-white mt-2 rounded-t-3xl px-6 py-4 border-b border-[#E2E4E9]">
                            <div className="flex items-center justify-between">
                                <h1 className="text-[16px] font-medium text-[#0A0D14] text-center flex items-center gap-2">
                                    Dashboard</h1>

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
                                        {/* <BellIcon /> */}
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
                                            <div className="absolute right-0 mt-2 w-48 bg-white border border-[#E2E4E9] rounded-lg shadow-lg py-2">
                                                <a href="/profile" className="block px-4 py-2 text-sm text-[#525866] hover:bg-[#F6F8FA]">Profile</a>
                                                <a href="/settings" className="block px-4 py-2 text-sm text-[#525866] hover:bg-[#F6F8FA]">Settings</a>
                                                <a href="/logout" className="block px-4 py-2 text-sm text-[#525866] hover:bg-[#F6F8FA]">Logout</a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </header>
                        <div className='mt-0 bg-white rounded-b-3xl py-4 px-3.5 flex gap-4 justify-center flex-col'>
                            <div className='overview flex justify-between'>
                                <div className='flex gap-2'>
                                    <OverviewIcon /> <p className='font-medium text-[#0A0D14] text-[16px]'>Overview</p>
                                </div>
                                <div className='overview-filters flex gap-4 md:w-auto w-full justify-end'>
                                    <div className='p-1.5 items-center rounded-xl border justify-between border-(--stroke-soft-200,#E2E4E9) bg-[#FFFFFF] w-[140px] h-8 flex gap-1.5 text-[#525866]'>
                                        <CalendarOutlineIcon /> <p className='text-normal text-[14px]'>This Month</p> <ChevronDownNoOutline fill="#525866" width='9' height='10' />
                                    </div>
                                    <div className='p-1.5 items-center rounded-xl border text-normal justify-between text-[14px] border-(--stroke-soft-200,#E2E4E9) bg-[#FFFFFF] w-[86px] h-8 flex gap-1.5 text-[#525866]'>
                                        <ExportIcon /> Export
                                    </div>
                                </div>
                            </div>
                            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                                <div className='w-full h-fit gap-4 rounded-2xl border-[0.5px] border-[#E2E4E9] bg-[#FFFFFF] shadow-[0_2px_4px_0_#1B1C1D0A] flex flex-col p-4 py-5'>
                                    <div className='flex gap-1 items-center'>
                                        <div className='bg-[#F6F8FA] h-8 w-8 rounded-[10px] items-center justify-center flex'><WalletIcon /></div> <p className=''>Total Sales (3,483)</p>
                                    </div>
                                    <p className='font-medium text-[24px] text-[#0A0D14]'>₦19,234,489.00</p>
                                    <div className='flex gap-2 items-center'>
                                        <p className='text-[#525866] text-[12px] font-normal'>vs last month</p>
                                        <div className='bg-[#EFFAF6] flex items-center rounded-[6px] p-2 w-fit h-6'>
                                            <p className='text-[#38C793] font-medium text-xs'>13.9% </p>  <ArrowUp />
                                        </div>
                                    </div>
                                </div>
                                <div className='bg-[linear-gradient(270deg,#F4F9FF_0%,#FFFFFF_100%)] w-full h-fit gap-4 rounded-2xl border-[0.5px] border-[#E2E4E9] bg-[#FFFFFF] shadow-[0_2px_4px_0_#1B1C1D0A] flex flex-col p-4 py-5'>
                                    <div className='flex gap-1 items-center'>
                                        <div className='bg-[#F6F8FA] h-8 w-8 rounded-[10px] items-center justify-center flex'><TagIcon /></div>

                                        <p className='text-[#525866] font-normal text-[16px]'>Total Orders</p>
                                    </div>
                                    <p className='font-medium text-[24px] text-[#0A0D14]'>494</p>
                                    <div className='flex gap-2 items-center'>
                                        <p className='text-[#525866] text-[12px] font-normal'>vs last month</p>
                                        <div className='bg-[#EFFAF6] flex items-center rounded-[6px] p-2 w-fit h-6'>
                                            <p className='text-[#38C793] font-medium text-xs'>8.5% </p>  <ArrowUp />
                                        </div>
                                    </div>
                                </div>

                                <div className='bg-[linear-gradient(270deg,#F4FFFC_0%,#FFFFFF_100%)] w-full h-fit gap-4 rounded-2xl border-[0.5px] border-[#E2E4E9] bg-[#FFFFFF] shadow-[0_2px_4px_0_#1B1C1D0A] flex flex-col p-4 py-5'>
                                    <div className='flex gap-1 items-center'>
                                        <div className='bg-[#F6F8FA] h-8 w-8 rounded-[10px] items-center justify-center flex'><BoxArrowIcon /></div>
                                        <p className=''>Top Selling Product</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className='font-medium text-[24px] text-[#0A0D14]'>Nike Air Max</p>
                                            <div className='bg-[#F6F8FA] flex items-center rounded-[6px] p-2 w-fit h-6 py-1 px-2 mt-1'>
                                                <p className='text-[#525866] font-medium text-xs'>24 Units sold</p>
                                            </div>
                                        </div>
                                        {/* Placeholder for the shoe image from design if available, else just text for now */}
                                        {/* <Image src={ShoeImage} ... /> */}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='flex flex-col lg:flex-row gap-4 w-full mt-4'>
                            <RevenueChart />
                            <TopProducts />
                        </div>
                        <RecentOrders />
                    </div>
                </>)
        }
        </DashboardLayout >
    );
}
