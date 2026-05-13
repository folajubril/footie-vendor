import React from "react";

interface IconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const EmptyOrders: React.FC<IconProps> = ({ width = 120, height = 120, fill = "#E2E4E9" }) => {
    return (
        <svg width={width} height={height} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background circle/decoration */}
            <circle cx="60" cy="60" r="50" fill="#F9FAFB" />

            {/* Order/Clipboard illustration */}
            <rect x="45" y="40" width="30" height="40" rx="4" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="50" y1="50" x2="70" y2="50" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="50" y1="60" x2="70" y2="60" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="50" y1="70" x2="60" y2="70" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            {/* Magnifying glass to suggest searching */}
            <circle cx="75" cy="75" r="12" fill="white" stroke={fill} strokeWidth="2" />
            <path d="M84 84L90 90" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};

export default EmptyOrders;
