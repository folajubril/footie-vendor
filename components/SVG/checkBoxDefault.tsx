
import React from "react";

const CheckBoxDefaultIcon: React.FC = () => {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_408_1669)">
                <rect x="2" y="2" width="16" height="16" rx="8" fill="#E2E4E9" />
                <g filter="url(#filter0_d_408_1669)">
                    <rect x="3.5" y="3.5" width="13" height="13" rx="6.5" fill="white" />
                </g>
            </g>
            <defs>
                <filter id="filter0_d_408_1669" x="1.5" y="3.5" width="17" height="17" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="2" />
                    <feGaussianBlur stdDeviation="1" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.105882 0 0 0 0 0.109804 0 0 0 0 0.113725 0 0 0 0.12 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_408_1669" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_408_1669" result="shape" />
                </filter>
                <clipPath id="clip0_408_1669">
                    <rect width="20" height="20" fill="white" />
                </clipPath>
            </defs>
        </svg>


    );
};

export default CheckBoxDefaultIcon;
