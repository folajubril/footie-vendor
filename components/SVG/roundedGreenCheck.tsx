import React from "react";

interface LogoProps {
    width?: string;
    height?: string;
}

const RoundedCheck: React.FC<LogoProps> = ({ width, height }) => {
    return (
        <svg width={width ?? "20"} height={height ?? "20"} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10Z" fill="#1FC16B" />
            <path d="M15.1 7.45318L8.72559 13.82L4.90002 9.99954L6.17491 8.72636L8.72559 11.2736L13.8251 6.17999L15.1 7.45318Z" fill="white" />
        </svg>

    );
};

export default RoundedCheck;


