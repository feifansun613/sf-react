import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Topbar from '../components/Topbar';
import { fetchTransactions } from '../api/transactions';

const STATUS_MAP = {
  matched: { label: '已对账', color: '#0f7a4d', bg: '#e8f5ee' },
  error:   { label: '撮合异常', color: '#d11a2a', bg: '#fdf2f3' },
  wait:    { label: '待关联', color: '#b06a0e', bg: '#fbf2dc' },
  transit: { label: '在途', color: '#1f56b0', bg: '#e9f0fa' },
};

const CCY_SYM = { USD: '$', EUR: '€', GBP: '£', JPY: '¥' };

export default function TransactionList() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [all, setAll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const statusFilter = searchParams.get('status') || '';
  const currencyFilter = searchParams.get('currency') || '';

  useEffect(() => {
    setLoading(true);
    fetchTransactions().then(data => { setAll(data); setLoading(false); });
  }, []);

  const filtered = all.filter(t => {
    if (statusFilter && !statusFilter.split(',').includes(t.status)) return false;
    if (currencyFilter && t.currency !== currencyFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!t.id.toLowerCase().includes(q) && !t.platform.toLowerCase().includes(q) && !t.orderId.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const setStatus = (s) => {
    const p = new URLSearchParams(searchParams);
    if (s) p.set('status', s); else p.delete('status');
    p.delete('currency');
    setSearchParams(p);
  };

  const tabs = [
    { label: '全部', value: '' },
    { label: '已对账', value: 'matched' },
    { label: '待关联', value: 'wait' },
    { label: '撮合异常', value: 'error' },
    { label: '在途', value: 'transit' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
      <Topbar crumb="对账中心" sub="对账明细" />
      <div style={{ padding: '28px 32px 44px', overflowY: 'auto' }}>

        {/* 页头 */}
        <div className="reveal d1" style={{ marginBottom: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-.4px', color: 'var(--ink-0)' }}>对账明细</h1>
            <p style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 5 }}>2026年5月 · 共 {all.length} 笔收款记录</p>
          </div>
          <button onClick={() => navigate('/')} style={{ fontSize: 13, color: 'var(--ink-2)', background: '#fff', border: '1px solid var(--line)', borderRadius: 9, padding: '8px 16px', cursor: 'pointer', fontWeight: 500 }}>← 返回工作台</button>
        </div>

        {/* 筛选栏 */}
        <div className="reveal d2" style={{ background: 'var(--card)', borderRadius: 'var(--r-lg)', boxShadow: 'var(--sh-1)', marginBottom: 16, overflow: 'hidden' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--line-soft)', padding: '0 22px' }}>
            {tabs.map(tab => (
              <div key={tab.value} onClick={() => setStatus(tab.value)}
                style={{ padding: '14px 16px', fontSize: 13.5, fontWeight: statusFilter === tab.value ? 700 : 500, color: statusFilter === tab.value ? 'var(--sf-red)' : 'var(--ink-3)', cursor: 'pointer', borderBottom: statusFilter === tab.value ? '2px solid var(--sf-red)' : '2px solid transparent', marginBottom: -1, transition: '.15s' }}>
                {tab.label}
              </div>
            ))}
          </div>
          {/* Search + filters */}
          <div style={{ padding: '14px 22px', display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--ink-3)" strokeWidth="2" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="搜索交易 ID、平台、订单号..."
                style={{ width: '100%', padding: '9px 12px 9px 36px', fontSize: 13, border: '1px solid var(--line)', borderRadius: 9, outline: 'none', color: 'var(--ink-1)', background: '#fff' }} />
            </div>
            {['USD', 'EUR', 'GBP', 'JPY'].map(ccy => (
              <div key={ccy} onClick={() => { const p = new URLSearchParams(searchParams); if (currencyFilter === ccy) p.delete('currency'); else p.set('currency', ccy); setSearchParams(p); }}
                style={{ padding: '7px 14px', fontSize: 12.5, fontWeight: 600, borderRadius: 8, cursor: 'pointer', border: '1px solid', borderColor: currencyFilter === ccy ? 'var(--sf-red)' : 'var(--line)', color: currencyFilter === ccy ? 'var(--sf-red)' : 'var(--ink-2)', background: currencyFilter === ccy ? 'var(--sf-red-soft)' : '#fff', transition: '.15s' }}>
                {ccy}
              </div>
            ))}
          </div>
        </div>

        {/* 结果统计 */}
        <div className="reveal d3" style={{ fontSize: 13, color: 'var(--ink-3)', marginBottom: 10 }}>
          {loading ? '加载中...' : `显示 ${filtered.length} 笔 / 共 ${all.length} 笔`}
        </div>

        {/* 表格 */}
        <div className="reveal d3" style={{ background: 'var(--card)', borderRadius: 'var(--r-lg)', boxShadow: 'var(--sh-1)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--line-soft)' }}>
                {['交易ID', '日期', '平台', '币种', '金额', '折人民币', '状态', '备注', ''].map((h, i) => (
                  <th key={i} style={{ padding: '12px 18px', textAlign: 'left', fontSize: 12, color: 'var(--ink-3)', fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <TRow key={t.id} t={t} onClick={() => navigate(`/detail/${t.id}`)} />
              ))}
              {!loading && filtered.length === 0 && (
                <tr><td colSpan="9" style={{ padding: 40, textAlign: 'center', color: 'var(--ink-3)', fontSize: 14 }}>没有符合条件的交易</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TRow({ t, onClick }) {
  const [hovered, setHovered] = useState(false);
  const s = STATUS_MAP[t.status];
  return (
    <tr onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{ borderBottom: '1px solid var(--line-soft)', background: hovered ? 'var(--card-2)' : '#fff', cursor: 'pointer', transition: '.1s' }}>
      <td style={{ padding: '14px 18px', fontSize: 12.5, color: 'var(--ink-3)', fontVariantNumeric: 'tabular-nums', fontFamily: 'monospace' }}>{t.id}</td>
      <td style={{ padding: '14px 18px', fontSize: 13, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{t.date}</td>
      <td style={{ padding: '14px 18px', fontSize: 13.5, fontWeight: 600, color: 'var(--ink-1)' }}>{t.platform}</td>
      <td style={{ padding: '14px 18px' }}>
        <span style={{ fontSize: 12, fontWeight: 700, padding: '2px 8px', borderRadius: 6, background: 'var(--card-2)', color: 'var(--ink-2)' }}>{t.currency}</span>
      </td>
      <td style={{ padding: '14px 18px', fontSize: 14, fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--ink-0)' }}>
        {CCY_SYM[t.currency]}{t.amount.toLocaleString()}
      </td>
      <td style={{ padding: '14px 18px', fontSize: 13, fontVariantNumeric: 'tabular-nums', color: 'var(--ink-2)' }}>
        ¥{t.amountCNY.toLocaleString()}
      </td>
      <td style={{ padding: '14px 18px' }}>
        <span style={{ fontSize: 11.5, fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: s.bg, color: s.color }}>{s.label}</span>
      </td>
      <td style={{ padding: '14px 18px', fontSize: 12, color: 'var(--ink-3)', maxWidth: 200 }}>{t.note || '—'}</td>
      <td style={{ padding: '14px 18px', color: hovered ? 'var(--ink-1)' : 'var(--ink-4)', fontSize: 16, transition: '.15s' }}>›</td>
    </tr>
  );
}
