import React from 'react';

interface DeviceIconProps {
  device: string;
  className?: string;
}

const DeviceIcons: React.FC<DeviceIconProps> = ({ device, className = "w-8 h-8" }) => {
  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType.toLowerCase()) {
      case 'iphone':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
        );
      case 'ipad':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 4h20v16H2V4zm2 2v12h16V6H4zm2 2h12v8H6V8zm1 1v6h10V9H7z"/>
          </svg>
        );
      case 'macbook':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 4h20v12H2V4zm2 2v8h16V6H4zm2 1h12v6H6V7zm1 1v4h10V8H7z"/>
          </svg>
        );
      case 'imac':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 4h20v14H2V4zm2 2v10h16V6H4zm2 1h12v8H6V7zm1 1v6h10V8H7z"/>
          </svg>
        );
      case 'watch':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        );
      case 'laptop':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 6h16v10H4V6zm2 2v6h12V8H6zm1 1h10v4H7V9z"/>
          </svg>
        );
      default:
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        );
    }
  };

  return getDeviceIcon(device);
};

export default DeviceIcons;
