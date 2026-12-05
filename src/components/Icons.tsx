import type { SVGProps } from 'react';

const LOGO_DATA_URI =
  'data:image/png;base64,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';

export function LogoMark({ width = 38, height = 36, className }: SVGProps<SVGSVGElement> & { width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 251 240"
      width={width}
      height={height}
      className={className}
    >
      <image href={LOGO_DATA_URI} width="251" height="240" />
    </svg>
  );
}

export function ArrowLeft({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ChevronLeft({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function ChevronRight({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon({ size = 15 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export function AlertIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4l9 16H3z M12 10v4 M12 17h.01" />
    </svg>
  );
}

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'rocket':
      return <svg aria-hidden="true" {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case 'wrench':
      return <svg aria-hidden="true" {...props}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2-2z" /></svg>;
    case 'compass':
      return <svg aria-hidden="true" {...props}><circle cx="12" cy="12" r="9" /><path d="M16 8l-2 6-6 2 2-6z" /></svg>;
    case 'flow':
      return <svg aria-hidden="true" {...props}><path d="M4 6h5v5H4z M15 13h5v5h-5z M9 8.5h3a2 2 0 0 1 2 2V15.5h1" /></svg>;
    case 'cloud':
      return <svg aria-hidden="true" {...props}><path d="M7 18h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.7-1.4A3.5 3.5 0 0 0 7 18z" /></svg>;
    case 'chart':
      return <svg aria-hidden="true" {...props}><path d="M4 20h16 M7 16v-5 M12 16V7 M17 16v-8" /></svg>;
    case 'spark':
      return <svg aria-hidden="true" {...props}><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" /></svg>;
    case 'shield':
      return <svg aria-hidden="true" {...props}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-0.7-8-4.5-8-9V6z M9 12l2 2 4-4" /></svg>;
    case 'users':
      return <svg aria-hidden="true" {...props}><path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1 M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M22 19v-1a4 4 0 0 0-3-3.8 M16 3.3a3.5 3.5 0 0 1 0 6.4" /></svg>;
    case 'target':
      return <svg aria-hidden="true" {...props}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></svg>;
    case 'layers':
      return <svg aria-hidden="true" {...props}><path d="M12 3l9 4.5-9 4.5-9-4.5z M3 12l9 4.5 9-4.5 M3 16.5l9 4.5 9-4.5" /></svg>;
    case 'db':
      return <svg aria-hidden="true" {...props}><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></svg>;
    case 'clock':
      return <svg aria-hidden="true" {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case 'mail':
      return <svg aria-hidden="true" {...props}><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg>;
    case 'phone':
      return <svg aria-hidden="true" {...props}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
    case 'pin':
      return <svg aria-hidden="true" {...props}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></svg>;
    case 'link':
      return <svg aria-hidden="true" {...props}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>;
    case 'pause':
      return <svg aria-hidden="true" {...props}><path d="M9 6v12M15 6v12" /></svg>;
    case 'play':
      return <svg aria-hidden="true" {...props}><path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none" /></svg>;
    case 'alert':
      return <svg aria-hidden="true" {...props}><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>;
    default:
      return <svg aria-hidden="true" {...props}><circle cx="12" cy="12" r="9" /></svg>;
  }
}

export function PlatformLogo({
  platform,
  size = 'md',
  iconOnly = false,
}: {
  platform: 'sap' | 'databricks' | 'azure' | 'fabric';
  size?: 'md' | 'lg';
  iconOnly?: boolean;
}) {
  const isLg = size === 'lg';
  const iconSize = isLg ? 30 : 22;
  const cls = `${isLg ? ' is-lg' : ''}${iconOnly ? ' is-icon-only' : ''}`;

  switch (platform) {
    case 'sap':
      return (
        <div className={`plat-emblem plat-sap${cls}`}>
          <svg aria-hidden="true" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            <path d="M2 5h14l6 7-6 7H2V5z" fill="#0F3D44" />
            <text x="5" y="15.5" fill="#F2E6D3" fontSize="8.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', Inter, sans-serif">SAP</text>
          </svg>
          {!iconOnly && <span>SAP</span>}
        </div>
      );
    case 'databricks':
      return (
        <div className={`plat-emblem plat-databricks${cls}`}>
          <svg aria-hidden="true" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="#C8572E" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l8 4.5-8 4.5-8-4.5z" />
            <path d="M4 12l8 4.5 8-4.5" />
            <path d="M4 16.5l8 4.5 8-4.5" />
          </svg>
          {!iconOnly && <span>Databricks</span>}
        </div>
      );
    case 'azure':
      return (
        <div className={`plat-emblem plat-azure${cls}`}>
          <svg aria-hidden="true" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="#2F6FB0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 18h11a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.4 8.6 3.5 3.5 0 0 0 6.5 18z" />
          </svg>
          {!iconOnly && <span>Microsoft Azure</span>}
        </div>
      );
    case 'fabric':
      return (
        <div className={`plat-emblem plat-fabric${cls}`}>
          <svg aria-hidden="true" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            <rect x="4" y="12" width="4" height="8" rx="1" fill="#8C5A2B" />
            <rect x="10" y="8" width="4" height="12" rx="1" fill="#D9A03A" />
            <rect x="16" y="4" width="4" height="16" rx="1" fill="#1C3A2A" />
          </svg>
          {!iconOnly && <span>Power BI + Fabric</span>}
        </div>
      );
  }
}
