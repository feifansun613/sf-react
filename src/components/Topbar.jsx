export default function Topbar({ crumb, sub }) {
  return (
    <div style={{
      height: 64, background: 'var(--card)',
      borderBottom: '1px solid var(--line)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 32px', flexShrink: 0,
    }}>
      <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500 }}>
        {crumb} / <b style={{ color: 'var(--ink-1)', fontWeight: 600 }}>{sub}</b>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          fontSize: 13, color: 'var(--ink-2)', fontWeight: 500,
          border: '1px solid var(--line)', borderRadius: 9,
          padding: '7px 13px', cursor: 'pointer', background: '#fff',
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          2026年5月
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: 9,
          border: '1px solid var(--line)', background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: 'var(--ink-2)', position: 'relative',
        }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>
          <span style={{
            position: 'absolute', top: 8, right: 8, width: 7, height: 7,
            borderRadius: '50%', background: 'var(--sf-red)', boxShadow: '0 0 0 2px #fff',
          }} />
        </div>
      </div>
    </div>
  );
}
