import React, { useState } from 'react';
import { OptimizedImage } from './OptimizedImage';

interface ProgressiveImageProps {
  lowQualitySrc: string;
  highQualitySrc: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export const ProgressiveImage: React.FC<ProgressiveImageProps> = ({
  lowQualitySrc,
  highQualitySrc,
  alt,
  width = 800,
  height = 600,
  className = '',
}) => {
  const [isHighResLoaded, setIsHighResLoaded] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <OptimizedImage
        src={lowQualitySrc}
        alt={alt}
        width={width}
        height={height}
        className={`transition-opacity duration-300 ${
          isHighResLoaded ? 'opacity-0' : 'opacity-100'
        } absolute inset-0`}
        quality={20}
      />
      <OptimizedImage
        src={highQualitySrc}
        alt={alt}
        width={width}
        height={height}
        className={`transition-opacity duration-300 ${
          isHighResLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoadingComplete={() => setIsHighResLoaded(true)}
        quality={85}
      />
    </div>
  );
};

export default ProgressiveImage;
