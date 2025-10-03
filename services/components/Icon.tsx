
import React from 'react';

type IconName = 'logo' | 'settings' | 'knapsack' | 'queens' | 'maze' | 'trash' | 'plus' | 'play' | 'pause' | 'next' | 'prev' | 'reset' | 'explanation' | 'metrics' | 'check' | 'x' | 'gem' | 'book' | 'crown' | 'statue' | 'goblet' | 'key' | 'weight' | 'value' | 'flag' | 'pin';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
}

const ICONS: Record<IconName, React.ReactNode> = {
  logo: <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a6 6 0 016.38 8.13l-3.57-3.57m-8.18 8.18l-3.57 3.57A6 6 0 015.63 5.63l3.57 3.57m9.19-9.19a6 6 0 01-8.13 6.38l3.57-3.57m-8.18-8.18l-3.57-3.57A6 6 0 0114.37 15.6l-3.57-3.57" />,
  settings: <>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </>,
  knapsack: <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />,
  queens: <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" />,
  maze: <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />,
  trash: <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />,
  plus: <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />,
  play: <>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </>,
  pause: <path strokeLinecap="round" strokeLinejoin="round" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
  next: <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />,
  prev: <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />,
  reset: <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4a15.938 15.938 0 0112-2.13M20 20a15.938 15.938 0 01-12 2.13" />,
  explanation: <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />,
  metrics: <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
  check: <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />,
  x: <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />,
  gem: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c.504 0 1.007.016 1.509.047a4.5 4.5 0 013.982 5.422L16.5 17h-9l-.99-3.531a4.5 4.5 0 013.982-5.422A49.33 49.33 0 0112 8zm0 0V4m0 4c-3.148 0-6.023.235-8.5 1a.5.5 0 00-.5.5v2a.5.5 0 00.5.5c2.477.765 5.352 1 8.5 1s6.023-.235 8.5-1a.5.5 0 00.5-.5v-2a.5.5 0 00-.5-.5c-2.477-.765-5.352-1-8.5-1z" />,
  book: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />,
  crown: <path strokeLinecap="round" strokeLinejoin="round" d="M5 18h14M5 18a2 2 0 01-2-2V8a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2M5 18l4-5.5 2.5 3 2.5-3L19 18" />,
  statue: <path strokeLinecap="round" strokeLinejoin="round" d="M12 5.5s-2-2-4-2-4 2-4 4 2 4 4 4 4-2 4-4-2-2-4-2zm0 9s-2 2-4 2-4-2-4-4 2-4 4-4 4 2 4 4zm0-9a2 2 0 110 4 2 2 0 010-4zm0 9a2 2 0 110 4 2 2 0 010-4zm0 0V5.5m0 9v5.5m-4.5-9H3m13.5 0H12" />,
  goblet: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13c3 0 5-1.5 5-3.5S15 1 12 1 7 2.5 7 4.5 9 8 12 8zM5 21h14" />,
  key: <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a9 9 0 11-18 0 9 9 0 0118 0zM12 12a3 3 0 11-6 0 3 3 0 016 0z" />,
  weight: <>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 12a8 8 0 11-16 0 8 8 0 0116 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v.01M12 20v-.01M4 12h.01M20 12h-.01" />
  </>,
  value: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" />,
  flag: <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0l1.125-1.125a2.25 2.25 0 013.182 0l2.25 2.25a2.25 2.25 0 003.182 0l2.25-2.25a2.25 2.25 0 013.182 0l1.125 1.125M3 17v-7h18v7" />,
  pin: <>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </>,
};

export const Icon: React.FC<IconProps> = ({ name, className = 'w-6 h-6', ...props }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} {...props}>
      {ICONS[name]}
    </svg>
  );
};
