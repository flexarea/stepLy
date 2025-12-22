'use client';

import { forwardRef } from 'react';

interface ProgressBarProps {
  progress: number;
  onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
}

// Using forwardRef so the parent hook can attach the ref to the div
const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ progress, onMouseDown, onClick }, ref) => {
    return (
      <div
        ref={ref}
        className="mt-6 relative cursor-pointer group touch-none select-none py-2"
        onMouseDown={onMouseDown}
        onClick={onClick}
      >
        <div className="w-full h-1 bg-gray-300 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full will-change-[width]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div
          className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full shadow-sm group-hover:scale-125 transition-transform will-change-[left]"
          style={{ left: `${progress}%`, marginLeft: '-6px' }}
        />
      </div>
    );
  }
);

ProgressBar.displayName = 'ProgressBar';
export default ProgressBar;
