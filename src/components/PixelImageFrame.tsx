import React, { useState } from 'react';
import { VoxelCubeSprite } from './PixelSprites';

interface PixelImageFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
}

export const PixelImageFrame: React.FC<PixelImageFrameProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border-2 border-[#181C1A] dark:border-[#333E47] bg-[#EAEAE4] dark:bg-[#161B1F] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EAEAE4] via-[#E2E4DC] to-[#D4D8CE] dark:from-[#161B1F] dark:via-[#1C2228] dark:to-[#121619]">
          <VoxelCubeSprite className="w-12 h-12 mb-3" />
          <p className="font-display font-semibold text-base text-[#141816] dark:text-[#F1F4F2]">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1 max-w-xs">
              {fallbackSubtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
