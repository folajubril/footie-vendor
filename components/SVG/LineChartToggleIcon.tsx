import React from 'react';

const LineChartToggleIcon = ({ fill = "#525866", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M15.8333 5.83337L10.8333 10.8334L7.49996 7.50004L2.5 12.5" stroke={fill} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14.1666 5.83337H15.8333V7.50004" stroke={fill} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default LineChartToggleIcon;
