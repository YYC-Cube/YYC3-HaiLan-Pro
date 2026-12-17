import React from 'react';

/**
 * 品牌资源统一引用（全端一致）：
 * - icon：纯图形 logo（hailan-logo/），用于 App 图标、favicon、紧凑导航
 * - full：图文 logo（hailan-logo-icons/ 的 Web 适配版 icon.png），用于品牌展示
 */
const logoIcon = '/hailan-logo/pwa/icon-192x192.png';
const logoFull = '/icon.png';

interface BrandLogoProps {
  variant?: 'icon' | 'full';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** 隐私模式等深色背景下反白显示 */
  invert?: boolean;
}

export function BrandLogo({ variant = 'full', className = '', size = 'md', invert = false }: BrandLogoProps) {
  const sizeClasses = {
    sm: variant === 'icon' ? 'w-8 h-8' : 'h-8',
    md: variant === 'icon' ? 'w-12 h-12' : 'h-10',
    lg: variant === 'icon' ? 'w-16 h-16' : 'h-12',
    xl: variant === 'icon' ? 'w-24 h-24' : 'h-16',
  };

  const src = variant === 'icon' ? logoIcon : logoFull;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <img
        src={src}
        alt="Brand Logo"
        className={`object-contain ${sizeClasses[size]} ${invert ? 'brightness-0 invert' : ''}`}
      />
    </div>
  );
}
