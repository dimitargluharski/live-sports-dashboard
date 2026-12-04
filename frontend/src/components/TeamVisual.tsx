import React, { useState } from 'react';

interface TeamVisualProps {
  teamName: string;
  logoUrl?: string | null;
  flagUrl?: string | null;
  isEnded: boolean;
  isDarkTheme: boolean;
  size?: 'small' | 'default' | 'large' | 'responsive';
}

export const TeamVisual: React.FC<TeamVisualProps> = ({
  teamName,
  logoUrl,
  flagUrl,
  isEnded,
  isDarkTheme,
  size = 'default',
}) => {
  const [failedSources, setFailedSources] = useState<{
    logoUrl: string | null | undefined;
    flagUrl: string | null | undefined;
    urls: string[];
  } | null>(null);
  const failedUrls = failedSources && failedSources.logoUrl === logoUrl && failedSources.flagUrl === flagUrl
    ? failedSources.urls
    : [];
  const visualUrl = logoUrl && !failedUrls.includes(logoUrl)
    ? logoUrl
    : flagUrl && !failedUrls.includes(flagUrl) ? flagUrl : null;
  const visualSizeClass = size === 'large' ? 'h-10 w-10' : size === 'small' ? 'h-7 w-7' : size === 'responsive' ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-8 w-8';
  const visualClass = isEnded
    ? isDarkTheme
      ? 'opacity-60 grayscale'
      : 'opacity-70 grayscale'
    : '';
  const fallbackClass = isEnded
    ? isDarkTheme
      ? 'border-white/10 bg-[#1b1b1b] text-slate-500'
      : 'border-stone-400 bg-stone-200 text-stone-500'
    : isDarkTheme ? 'border-white/10 bg-white/5 text-slate-400' : 'border-slate-200 bg-slate-100 text-slate-600';

  if (visualUrl) {
    return (
      <img
        src={visualUrl}
        alt={`${teamName} emblem`}
        onError={() => setFailedSources({ logoUrl, flagUrl, urls: [...failedUrls, visualUrl] })}
        className={`${visualSizeClass} shrink-0 object-contain ${visualClass}`}
      />
    );
  }

  return (
    <span role="img" aria-label={`${teamName} emblem`} className={`inline-flex ${visualSizeClass} shrink-0 items-center justify-center rounded-full border text-xs font-bold ${fallbackClass}`}>
      {teamName.slice(0, 2).toUpperCase()}
    </span>
  );
};
