import React from "react";
import Image from "next/image";

interface SettingsIconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const SettingsIcon: React.FC<SettingsIconProps> = ({ width = 24, height = 24, fill }) => {
    return <Image src="/settings.svg" alt="Settings" width={width} height={height} style={fill ? { filter: `brightness(0) saturate(100%) ${fill}` } : undefined} />;
};

export default SettingsIcon;
