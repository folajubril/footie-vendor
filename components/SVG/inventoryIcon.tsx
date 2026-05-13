import React from "react";
import Image from "next/image";

interface InventoryIconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const InventoryIcon: React.FC<InventoryIconProps> = ({ width = 24, height = 24, fill }) => {
    return <Image src="/inventory.svg" alt="Inventory" width={width} height={height} style={fill ? { filter: `brightness(0) saturate(100%) ${fill}` } : undefined} />;
};

export default InventoryIcon;
