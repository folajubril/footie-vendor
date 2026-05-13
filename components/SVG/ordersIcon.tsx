import React from "react";
import Image from "next/image";

interface OrdersIconProps {
    width?: number;
    height?: number;
    fill?: string;
}

const OrdersIcon: React.FC<OrdersIconProps> = ({ width = 24, height = 24, fill }) => {
    return <Image src="/orders.svg" alt="Orders" width={width} height={height} style={fill ? { filter: `brightness(0) saturate(100%) ${fill}` } : undefined} />;
};

export default OrdersIcon;
