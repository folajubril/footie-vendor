import React from "react";

interface LogoProps {
    width?: string;
    height?: string;
}

const UncheckedBox: React.FC<LogoProps> = ({ width, height }) => {
    return (
        <svg width={width ?? "20"} height={height ?? "20"} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_375_1926)">
                <rect x="2" width="15.6" height="15.6" rx="2.6" fill="white" />
            </g>
            <defs>
                <filter id="filter0_d_375_1926" x="0" y="0" width="19.6001" height="19.6001" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="1" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.105882 0 0 0 0 0.109804 0 0 0 0 0.113725 0 0 0 0.12 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_375_1926" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_375_1926" result="shape" />
                </filter>
            </defs>
        </svg>


    );
};

export default UncheckedBox;
