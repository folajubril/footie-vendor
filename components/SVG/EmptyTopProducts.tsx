import React from "react";

interface IconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const EmptyTopProducts: React.FC<IconProps> = ({ width = 120, height = 120, fill = "#E2E4E9" }) => {
    return (
        <svg width={width} height={height} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background circle/decoration */}
            <circle cx="60" cy="60" r="50" fill="#F9FAFB" />

            {/* Box/Product illustration */}
            <path d="M40 50L60 40L80 50V70L60 80L40 70V50Z" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M40 50L60 60L80 50" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M60 80V60" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            {/* Floating elements to suggest emptiness/space */}
            <circle cx="90" cy="30" r="4" fill={fill} fillOpacity="0.5" />
            <circle cx="30" cy="90" r="2" fill={fill} fillOpacity="0.5" />
        </svg>
    );
};

export default EmptyTopProducts;
