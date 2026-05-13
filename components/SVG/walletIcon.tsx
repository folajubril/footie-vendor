import React from "react";
import Image from "next/image";

interface WalletIconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const WalletIcon: React.FC<WalletIconProps> = ({ width = 24, height = 24, fill }) => {
    return <Image src="/wallet.svg" alt="Wallet" width={width} height={height} style={fill ? { filter: `brightness(0) saturate(100%) ${fill}` } : undefined} />;
};

export default WalletIcon;
