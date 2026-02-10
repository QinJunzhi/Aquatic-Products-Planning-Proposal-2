
import React from 'react';

interface PixelProps {
  size?: number;
  className?: string;
  color?: string;
}

export const PixelFish: React.FC<PixelProps> = ({ size = 48, className = "", color = "#3b82f6" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="2" y="6" width="2" height="4" fill={color} />
    <rect x="4" y="4" width="8" height="8" fill={color} />
    <rect x="12" y="6" width="2" height="4" fill={color} />
    <rect x="14" y="5" width="2" height="6" fill={color} />
    <rect x="5" y="6" width="2" height="2" fill="white" />
    <rect x="6" y="7" width="1" height="1" fill="black" />
  </svg>
);

export const PixelCrab: React.FC<PixelProps> = ({ size = 48, className = "", color = "#ef4444" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="6" width="10" height="6" fill={color} />
    <rect x="1" y="4" width="3" height="3" fill={color} />
    <rect x="12" y="4" width="3" height="3" fill={color} />
    <rect x="2" y="12" width="2" height="2" fill={color} />
    <rect x="12" y="12" width="2" height="2" fill={color} />
    <rect x="5" y="8" width="2" height="2" fill="white" />
    <rect x="9" y="8" width="2" height="2" fill="white" />
  </svg>
);

export const PixelShrimp: React.FC<PixelProps> = ({ size = 48, className = "", color = "#fb923c" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="4" y="4" width="4" height="2" fill={color} />
    <rect x="6" y="6" width="6" height="4" fill={color} />
    <rect x="10" y="10" width="4" height="2" fill={color} />
    <rect x="12" y="4" width="1" height="1" fill="black" />
  </svg>
);

export const PixelAnchor: React.FC<PixelProps> = ({ size = 48, className = "", color = "#64748b" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="7" y="2" width="2" height="10" fill={color} />
    <rect x="4" y="4" width="8" height="2" fill={color} />
    <rect x="2" y="9" width="2" height="3" fill={color} />
    <rect x="12" y="9" width="2" height="3" fill={color} />
    <rect x="4" y="12" width="8" height="2" fill={color} />
  </svg>
);

export const PixelBubble: React.FC<PixelProps> = ({ size = 16, className = "", color = "#cbd5e1" }) => (
  <svg width={size} height={size} viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="2" y="1" width="4" height="6" fill={color} opacity="0.4" />
    <rect x="1" y="2" width="6" height="4" fill={color} opacity="0.4" />
    <rect x="3" y="2" width="1" height="1" fill="white" />
  </svg>
);

export const PixelChest: React.FC<PixelProps> = ({ size = 48, className = "", color = "#a16207" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="2" y="4" width="12" height="8" fill={color} />
    <rect x="2" y="8" width="12" height="1" fill="#713f12" />
    <rect x="7" y="7" width="2" height="2" fill="#fbbf24" />
    <rect x="1" y="5" width="1" height="6" fill="#451a03" />
    <rect x="14" y="5" width="1" height="6" fill="#451a03" />
  </svg>
);
