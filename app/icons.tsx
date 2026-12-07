// 직접 그린 아이콘 (굵기 1.9, 둥근 끝 — 모두 같은 규칙)
type P = { size?: number; className?: string };

function Svg({ size = 18, className, children }: P & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export const ArrowRight = (p: P) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const ArrowLeft = (p: P) => <Svg {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></Svg>;
export const Replay = (p: P) => <Svg {...p}><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1M3.5 4.5v4.8h4.8" /></Svg>;
export const Play = (p: P) => <Svg {...p}><path d="M7 4.5v15l12-7.5z" /></Svg>;
export const Down = (p: P) => <Svg {...p}><path d="M12 5v14M6 13l6 6 6-6" /></Svg>;
export const Send = (p: P) => <Svg {...p}><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" /></Svg>;
export const Return = (p: P) => <Svg {...p}><path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v4" /></Svg>;
export const Page = (p: P) => <Svg {...p}><path d="M6 3h9l4 4v14H6zM15 3v4h4" /></Svg>;
export const Cube = (p: P) => <Svg {...p}><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" /></Svg>;
export const Gear = (p: P) => (
  <Svg {...p}>
    <path d="M19.32 9.97 L22.07 10.37 L22.07 13.63 L19.32 14.03 L18.61 15.75 L20.27 17.97 L17.97 20.27 L15.75 18.61 L14.03 19.32 L13.63 22.07 L10.37 22.07 L9.97 19.32 L8.25 18.61 L6.03 20.27 L3.73 17.97 L5.39 15.75 L4.68 14.03 L1.93 13.63 L1.93 10.37 L4.68 9.97 L5.39 8.25 L3.73 6.03 L6.03 3.73 L8.25 5.39 L9.97 4.68 L10.37 1.93 L13.63 1.93 L14.03 4.68 L15.75 5.39 L17.97 3.73 L20.27 6.03 L18.61 8.25Z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);
