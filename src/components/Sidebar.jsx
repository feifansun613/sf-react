import { useNavigate, useLocation } from 'react-router-dom';

const BASE = import.meta.env.BASE_URL;

const navItems = [
  { label: '资金管理', type: 'label' },
  { label: '账户总览', path: null, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/></svg> },
  { label: '对账中心', path: '/', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg> },
  { label: '结售汇', path: null, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg> },
  { label: '收付款', path: null, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> },
  { label: '经营', type: 'label' },
  { label: '数据报表', path: null, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg> },
  { label: '设置', path: null, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 11-2.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg> },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside style={{
      width: 220, background: 'var(--sf-black)', color: '#fff',
      flexShrink: 0, display: 'flex', flexDirection: 'column',
      padding: '22px 0 18px', position: 'relative',
    }}>
      <div style={{
        content: '', position: 'absolute', left: 0, top: 0,
        width: 2, height: 48, background: 'linear-gradient(180deg,var(--sf-red),transparent)',
      }} />

      <div style={{
        display: 'flex', alignItems: 'center', gap: 11,
        padding: '0 22px 22px', borderBottom: '1px solid rgba(255,255,255,.07)',
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,.32), 0 0 0 1px rgba(255,255,255,.06)',
          overflow: 'hidden',
        }}>
          <img src={`${BASE}assets/sf-logo-round.png`} alt="SF" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.4px' }}>顺丰跨境支付</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.42)', marginTop: 2, letterSpacing: '.3px' }}>商户工作台</div>
        </div>
      </div>

      <nav style={{ padding: '14px 12px', flex: 1 }}>
        {navItems.map((item, i) => {
          if (item.type === 'label') return (
            <div key={i} style={{
              fontSize: 10.5, color: 'rgba(255,255,255,.32)',
              padding: '14px 12px 6px', letterSpacing: '1.2px',
              textTransform: 'uppercase', fontWeight: 600,
            }}>{item.label}</div>
          );

          const isActive = item.path && location.pathname === item.path;
          return (
            <div key={i}
              onClick={() => item.path && navigate(item.path)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 9,
                color: isActive ? '#fff' : 'rgba(255,255,255,.6)',
                fontSize: 13.5, cursor: item.path ? 'pointer' : 'default',
                marginBottom: 2,
                background: isActive ? 'rgba(209,26,42,.95)' : 'transparent',
                fontWeight: isActive ? 600 : 400,
                boxShadow: isActive ? '0 6px 16px rgba(209,26,42,.32), inset 0 1px 0 rgba(255,255,255,.12)' : 'none',
                transition: 'all .15s',
              }}
            >
              <span style={{ width: 17, height: 17, flexShrink: 0 }}>{item.icon}</span>
              {item.label}
            </div>
          );
        })}
      </nav>

      <div style={{
        padding: '14px 16px', margin: '0 8px',
        borderTop: '1px solid rgba(255,255,255,.07)',
        display: 'flex', alignItems: 'center', gap: 11,
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg,#3a3f4c,#1f2128)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 600, color: '#fff',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.1)',
        }}>孙</div>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#fff' }}>跨境贸易公司名称</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.45)', marginTop: 1 }}>财务负责人</div>
        </div>
      </div>
    </aside>
  );
}
