import React from "react";
import Image from "next/image";

interface SupportIconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const SupportIcon: React.FC<SupportIconProps> = ({ width = 24, height = 24, fill }) => {
    return <Image src="/support.svg" alt="Support" width={width} height={height} style={fill ? { filter: `brightness(0) saturate(100%) ${fill}` } : undefined} />;
};

export default SupportIcon;
