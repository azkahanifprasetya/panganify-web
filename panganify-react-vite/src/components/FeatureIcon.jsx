export default function FeatureIcon({ name }) {
  const icons = {
    planning: <><circle cx="12" cy="12" r="7"/><path d="M3 3v5m2-5v5m-1 0v13m16-18v18m0-18q-5 4-3 8h3"/></>,
    blockchain: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6h5a3 3 0 0 1 3 3v5M6 10v5a3 3 0 0 0 3 3h5"/></>,
    scanner: <><path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M3 12h18"/><circle cx="12" cy="12" r="3"/></>,
    recycle: <path d="m7 4 4-2 4 7m0 0-5-1m5 1 2-4M20 11l2 4-4 6h-7m0 0 3-4m-3 4 3 2M7 19H3l-2-6 4-6m0 0 1 5m-1-5-5 1"/>,
    emergency: <><path d="M12 22s7-6 7-13a7 7 0 1 0-14 0c0 7 7 13 7 13Z"/><path d="M12 6v6M9 9h6"/></>,
    education: <path d="M12 6C8 3 4 4 2 5v15c4-2 7-1 10 1 3-2 6-3 10-1V5c-2-1-6-2-10 1Zm0 0v15"/>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>;
}
