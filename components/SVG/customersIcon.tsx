import React from "react";
import Image from "next/image";

interface CustomersIconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const CustomersIcon: React.FC<CustomersIconProps> = ({ width = 24, height = 24, fill }) => {
    return <Image src="/customers.svg" alt="Customers" width={width} height={height} style={fill ? { filter: `brightness(0) saturate(100%) ${fill}` } : undefined} />;
};

export default CustomersIcon;
