import React from "react";
import Image from "next/image";

interface AnalyticsIconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const AnalyticsIcon: React.FC<AnalyticsIconProps> = ({ width = 24, height = 24, fill }) => {
    return <Image src="/analytics.svg" alt="Analytics" width={width} height={height} style={fill ? { filter: `brightness(0) saturate(100%) ${fill}` } : undefined} />;
};

export default AnalyticsIcon;
