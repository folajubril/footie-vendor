import React from "react";

interface NigeriaFlagProps {
    width?: string;
    height?: string;
}

const NigeriaFlag: React.FC<NigeriaFlagProps> = ({ width, height }) => {
  return (
    <svg width={width ?? "20"} height={height ?? "20"} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 10C0 14.2997 2.71375 17.9651 6.52176 19.378V0.622031C2.71375 2.03492 0 5.70039 0 10Z" fill="#6DA544"/>
      <path d="M19.9998 10C19.9998 5.70039 17.286 2.03492 13.478 0.622031V19.3781C17.286 17.9651 19.9998 14.2997 19.9998 10Z" fill="#6DA544"/>
    </svg>
  );
};

export default NigeriaFlag;