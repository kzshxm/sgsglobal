type IconName = "Strategy" | "Operations" | "Growth" | "Transformation" | "pin" | "compass" | "check";
const shapes: Record<IconName, React.ReactNode> = {
  Strategy: <><path d="M4 14 15 3l11 11-11 11z"/><path d="m4 19 11 11 11-11M15 3v22"/></>,
  Operations: <><path d="M4 9h22M4 17h22M4 25h22"/><path d="M9 6v6m13 2v6m-10 2v6" strokeWidth="3.8"/></>,
  Growth: <><path d="M4 27h23M6 23v-6h4v6m4 0V13h4v10m4 0V8h4v15M4 12l8-6 5 2 9-6"/></>,
  Transformation: <><path d="m15 2 11 6-11 6L4 8zM4 13l11 6 11-6M4 18l11 6 11-6M4 23l11 6 11-6"/></>,
  pin: <><path d="M24 13c0 7-8 14-8 14S8 20 8 13a8 8 0 1 1 16 0Z"/><circle cx="16" cy="13" r="2.8"/></>,
  compass: <><circle cx="16" cy="16" r="11"/><path d="m20.7 10.5-3.3 7.2-6.1 3.8 3.3-7.2z"/></>,
  check: <path d="m6 16 7 7 14-15"/>,
};
export function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>;
}
