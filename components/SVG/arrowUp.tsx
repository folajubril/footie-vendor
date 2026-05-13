import React from "react";

interface iconProps {
    width?: string;
    height?: string;
    fill?: string;
}

const ArrowUp: React.FC<iconProps> = ({ width, height, fill }) => {
    return (
        <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.60845 2.0097V8.4H3.55845V2.0097L0.74235 4.8258L0 4.08345L4.08345 0L8.1669 4.08345L7.42455 4.8258L4.60845 2.0097Z" fill="#38C793" />
        </svg>
    );
};

export default ArrowUp;
