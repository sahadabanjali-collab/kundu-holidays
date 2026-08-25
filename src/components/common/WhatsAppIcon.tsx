import React from 'react';

interface WhatsAppIconProps {
  className?: string;
  size?: number | string;
}

/**
 * Official WhatsApp Brand Logo
 * Features the signature green circular bubble with pointer tail and white telephone handset.
 */
export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({
  className = 'w-6 h-6',
  size,
}) => {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* WhatsApp Official Green Background Circle & Tail */}
      <path
        fill="#25D366"
        d="M24 4C12.954 4 4 12.954 4 24c0 3.53 0.916 6.845 2.518 9.728L4.2 43.8l10.366-2.28C17.33 43.12 20.57 44 24 44c11.046 0 20-8.954 20-20S35.046 4 24 4z"
      />
      {/* Official White Telephone Receiver */}
      <path
        fill="#FFFFFF"
        d="M33.4 28.52c-.52-.26-3.08-1.52-3.56-1.7-.48-.18-.83-.26-1.18.26-.35.52-1.35 1.7-1.65 2.05-.3.35-.61.39-1.13.13-.52-.26-2.2-0.81-4.19-2.58-1.55-1.38-2.6-3.09-2.9-3.61-.3-.52-.03-.8.23-1.06.23-.23.52-.61.78-.91.26-.3.35-.52.52-.87.17-.35.09-.65-.04-.91-.13-.26-1.18-2.83-1.61-3.87-.42-1.02-.85-.88-1.18-.9-.3-.02-.65-.02-1-.02-.35 0-.91.13-1.39.65-.48.52-1.83 1.78-1.83 4.35s1.87 5.04 2.13 5.39c.26.35 3.68 5.62 8.91 7.88 1.24.54 2.22.86 2.98 1.1.84.27 2.4.24 3.3.13 1.01-.15 3.08-1.26 3.52-2.48.43-1.22.43-2.26.3-2.48-.13-.21-.48-.35-1-.61z"
      />
    </svg>
  );
};
