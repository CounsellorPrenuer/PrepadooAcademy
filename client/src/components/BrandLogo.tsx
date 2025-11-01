import { useState } from "react";
import logoImage from "@assets/Screenshot 2025-11-01 204805_1762019908515.png";

interface BrandLogoProps {
  className?: string;
  height?: string;
  showText?: boolean;
  textSize?: string;
  textClassName?: string;
  lazy?: boolean;
}

export function BrandLogo({ 
  className = "", 
  height = "h-[42px]",
  showText = false,
  textSize = "text-xl",
  textClassName = "",
  lazy = false
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {!imageError ? (
        <img 
          src={logoImage} 
          alt="Prepadoo Academy Logo" 
          className={`${height} w-auto object-contain`}
          onError={handleImageError}
          loading={lazy ? "lazy" : "eager"}
        />
      ) : (
        <div className={`${height} w-auto flex items-center justify-center`}>
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="h-full w-auto text-primary"
          >
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </div>
      )}
      {showText && (
        <div className={`font-serif ${textSize} font-bold text-gradient-orange-purple ${textClassName}`}>
          Prepadoo Academy
        </div>
      )}
    </div>
  );
}
