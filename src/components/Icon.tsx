export function Icon({ name }: { name: string }) {
  const svgData: Record<string, string> = {
    sun: '<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/></svg>',
    sparkles: '<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="4" cy="4" r="1"/><circle cx="8" cy="4" r="1"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27"/></svg>',
    zap: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 7 9-5 9 5 9-5 9 5h9l-1-7z"/></svg>',
    layout: '<svg width="16" height="16" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>',
    skip: '<svg width="16" height="16" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>',
    play: '<svg width="16" height="16" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" ry="2"/><rect x="3" y="12" width="18" height="14" rx="2" ry="2"/></svg>',
    info: '<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12" y2="16"/></svg>',
  };
  
  const svg = svgData[name];
  if (!svg) return <span>{name}</span>;
  return <div className="h-4 w-4" dangerouslySetInnerHTML={{ __html: svg }} />;
}
