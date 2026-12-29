import React from 'react';

// The four tile icons of AACR's landing page concept (24×24 line icons).
const ICONS: Record<string, React.ReactNode> = {
  learn: (
    <path d="M4 5 C7 4, 10 4.5, 12 6 C14 4.5, 17 4, 20 5 V19 C17 18, 14 18.5, 12 20 C10 18.5, 7 18, 4 19 Z M12 6 V20" />
  ),
  access: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6 V18 C4 19.7 7.6 21 12 21 C16.4 21 20 19.7 20 18 V6 M4 12 C4 13.7 7.6 15 12 15 C16.4 15 20 13.7 20 12" />
    </>
  ),
  training: (
    <path d="M2 9 L12 4 L22 9 L12 14 Z M6 11.5 V16 C8 18.5, 16 18.5, 18 16 V11.5 M22 9 V15" />
  ),
  visualize: (
    <path d="M4 20 H20 M6 16 V12 M11 16 V8 M16 16 V10 M4 9 L10 4 L14 7 L20 3" />
  ),
};

interface TileIconProps {
  name: string;
  className?: string;
}

const TileIcon = ({ name, className }: TileIconProps) =>
  ICONS[name] ? (
    <svg
      viewBox="0 0 24 24"
      width={28}
      height={28}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONS[name]}
      </g>
    </svg>
  ) : null;

export default TileIcon;
