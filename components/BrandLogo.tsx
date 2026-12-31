"use client";

import Image from "next/image";
import { useState } from "react";
import { withBasePath } from "@/lib/site";

type BrandLogoProps = {
  className?: string;
  alt?: string;
  preload?: boolean;
  sizes?: string;
};

export function CorporateLogoSvg({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 320 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect fill="#FFFFFF" height="120" rx="2" width="320" />
      <g transform="translate(22, 16)">
        <path
          d="M12 64C22 44 41 33 61 32C44 40 31 50 22 64H12Z"
          fill="#6FA82F"
        />
        <text
          fill="#1B3B2B"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="48"
          fontWeight="700"
          letterSpacing="-1.5"
          x="34"
          y="58"
        >
          BIO
        </text>
        <path
          d="M142 18C152 10 165 11 171 21C160 25 148 25 142 18Z"
          fill="#6FA82F"
        />
        <path
          d="M126 12C139 5 151 12 151 24C139 27 128 21 126 12Z"
          fill="#1B3B2B"
        />
        <line
          stroke="#1B3B2B"
          strokeLinecap="round"
          strokeWidth="2.2"
          x1="12"
          x2="262"
          y1="71"
          y2="71"
        />
        <line
          stroke="#6FA82F"
          strokeLinecap="round"
          strokeWidth="3"
          x1="96"
          x2="178"
          y1="71"
          y2="71"
        />
        <text
          fill="#1B3B2B"
          fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
          fontSize="16.5"
          fontWeight="700"
          letterSpacing="2.2"
          x="14"
          y="94"
        >
          AGRO FORESTAL
        </text>
        <text
          fill="#6FA82F"
          fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
          fontSize="16.5"
          fontWeight="700"
          letterSpacing="1.6"
          x="217"
          y="94"
        >
          SRL
        </text>
      </g>
    </svg>
  );
}

export function BrandLogo({
  className,
  alt = "Bio Agro Forestal SRL",
  preload = false,
  sizes,
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return <CorporateLogoSvg className={className} />;
  }

  return (
    <Image
      alt={alt}
      className={className}
      height={1086}
      onError={() => setImageError(true)}
      preload={preload}
      sizes={sizes}
      src={withBasePath("/images/logo-bioagroforestal.png")}
      width={1448}
    />
  );
}
