import React, { useState } from 'react';

const SidebarVerificationCard = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div className="bg-white rounded-2xl p-4 border border-[#E2E4E9] flex flex-col items-center text-center relative mx-2 mb-4 shadow-sm">
            {/* Close button */}
            <button
                onClick={() => setIsVisible(false)}
                className="absolute right-3 top-3 text-[#A3A3A3] hover:text-[#525866]"
            >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {/* Progress Circle */}
            <div className="relative w-16 h-16 mb-3 mt-2">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="#F0F2F5"
                        strokeWidth="6"
                        fill="transparent"
                    />
                    <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="#71B219"
                        strokeWidth="6"
                        fill="transparent"
                        strokeDasharray={175.93} // 2 * pi * 28
                        strokeDashoffset={175.93 * 0.6} // 40% filled means 60% offset remaining
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[#0A0D14] text-xs font-semibold">40%</span>
                </div>
            </div>

            <h3 className="text-[#0A0D14] text-[14px] font-semibold mb-1">Verify your Business</h3>
            <p className="text-[#525866] text-[12px] leading-tight mb-4">
                Verify your business information to unlock all features.
            </p>

            <button className="w-full py-2 bg-white border border-[#E2E4E9] rounded-xl text-[#0A0D14] text-xs font-medium hover:bg-gray-50 transition-colors">
                Complete Verification
            </button>
        </div>
    );
};

export default SidebarVerificationCard;
