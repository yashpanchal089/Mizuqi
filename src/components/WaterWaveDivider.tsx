import React from 'react';

interface WaterWaveDividerProps {
  flip?: boolean;
  className?: string;
}

export const WaterWaveDivider: React.FC<WaterWaveDividerProps> = ({
  flip = false,
  className = '',
}) => {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <div className="relative h-12 sm:h-16 w-[200%] flex">
        <svg
          className="w-full h-full animate-water-wave text-sky-100/70"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C150,90 350,0 600,50 C850,100 1050,10 1200,40 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
        <svg
          className="w-full h-full animate-water-wave-slow text-sky-200/40 absolute inset-0"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C200,10 400,100 600,50 C800,0 1000,90 1200,60 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
};
