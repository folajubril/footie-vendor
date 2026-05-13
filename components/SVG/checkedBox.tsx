import React from "react";

interface LogoProps {
    width?: string;
    height?: string;
}

const CheckedBox: React.FC<LogoProps> = ({ width, height }) => {
    return (
        <svg width={width ?? "24"} height={height ?? "24"} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="path-1-inside-1_314_6076" fill="white">
                <path d="M2.3999 6.3999C2.3999 4.19076 4.19076 2.3999 6.3999 2.3999H17.5999C19.809 2.3999 21.5999 4.19076 21.5999 6.3999V17.5999C21.5999 19.809 19.809 21.5999 17.5999 21.5999H6.3999C4.19076 21.5999 2.3999 19.809 2.3999 17.5999V6.3999Z" />
            </mask>
            <g filter="url(#filter0_i_314_6076)">
                <path d="M2.3999 6.3999C2.3999 4.19076 4.19076 2.3999 6.3999 2.3999H17.5999C19.809 2.3999 21.5999 4.19076 21.5999 6.3999V17.5999C21.5999 19.809 19.809 21.5999 17.5999 21.5999H6.3999C4.19076 21.5999 2.3999 19.809 2.3999 17.5999V6.3999Z" fill="#7ACE00" />
            </g>
            <path d="M2.3999 6.3999C2.3999 3.63848 4.63848 1.3999 7.3999 1.3999H16.5999C19.3613 1.3999 21.5999 3.63848 21.5999 6.3999C21.5999 4.74305 19.809 3.3999 17.5999 3.3999H6.3999C4.19076 3.3999 2.3999 4.74305 2.3999 6.3999ZM21.5999 21.5999H2.3999H21.5999ZM2.3999 21.5999V2.3999V21.5999ZM21.5999 2.3999V21.5999V2.3999Z" fill="#365903" mask="url(#path-1-inside-1_314_6076)" />
            <path fillRule="evenodd" clipRule="evenodd" d="M17.4365 9.63632L10.8001 16.2727L6.56372 12.0363L7.83651 10.7635L10.8001 13.7271L16.1637 8.36353L17.4365 9.63632Z" fill="white" />
            <defs>
                <filter id="filter0_i_314_6076" x="2.3999" y="2.3999" width="19.2" height="21.2" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="1" />
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.0864 0 0 0 0 0.14784 0 0 0 0 0.3936 0 0 0 0.32 0" />
                    <feBlend mode="normal" in2="shape" result="effect1_innerShadow_314_6076" />
                </filter>
            </defs>
        </svg>

    );
};

export default CheckedBox;
