import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Topbar from '../components/Topbar';
import { Toast, useToast } from '../components/Toast';
import { fetchSummary } from '../api/transactions';

const ccyInfo = {
  USD: { flag: '🇺🇸', name: '美国账户', sym: '$', tint: '#dbeafe', income: '$96,400', bal: '148,230.50' },
  EUR: { flag: '🇪🇺', name: '欧洲账户', sym: '€', tint: '#fef3c7', income: '€41,200', bal: '62,840.00' },
  GBP: { flag: '🇬🇧', name: '英国账户', sym: '£', tint: '#e0e7ff', income: '£19,800', bal: '28,510.20' },
  JPY: { flag: '🇯🇵', name: '日本账户', sym: '¥', tint: '#fce7f3', income: '¥1,580,000', bal: '2,140,000' },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { msg, visible, show } = useToast();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    fetchSummary().then(setSummary);
  }, []);

  const goList = (params = '') => navigate('/list' + (params ? '?' + params : ''));

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
        <Topbar crumb="对账中心" sub="对账工作台" />
        <div style={{ padding: '28px 32px 44px', overflowY: 'auto' }}>

          {/* 页头 */}
          <div className="reveal d1" style={{ marginBottom: 22, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-.4px', color: 'var(--ink-0)' }}>
                对账工作台
                <span className="live-dot">数据更新于 2 分钟前</span>
              </h1>
              <p style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 5 }}>多平台、多币种收款资金一站式核对</p>
            </div>
          </div>

          {/* KPI */}
          <div className="reveal d1" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 14, marginBottom: 18 }}>
            {/* Hero */}
            <div onClick={() => goList()} style={{
              background: 'linear-gradient(135deg,#0c0c0e 0%,#1a1a1f 100%)',
              borderRadius: 'var(--r-lg)', padding: '20px 22px', position: 'relative',
              overflow: 'hidden', cursor: 'pointer', transition: 'all .2s',
              boxShadow: 'var(--sh-1)',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ position: 'absolute', right: -30, top: -30, width: 180, height: 180, background: 'radial-gradient(circle,rgba(209,26,42,.32) 0%,transparent 70%)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', top: 18, right: 18, display: 'flex', alignItems: 'flex-end', gap: 3, height: 28 }}>
                {[28, 50, 38, 65, 54, 78, 100].map((h, i) => (
                  <span key={i} style={{ width: 4, height: `${h}%`, background: i === 6 ? 'var(--sf-red)' : 'rgba(255,255,255,.28)', borderRadius: 2, boxShadow: i === 6 ? '0 0 10px rgba(209,26,42,.55)' : 'none', display: 'block' }} />
                ))}
              </div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,.55)', marginBottom: 12, fontWeight: 500 }}>本月总入账（折人民币）</div>
              <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-.8px', color: '#fff', fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: 'rgba(255,255,255,.55)', marginRight: 3 }}>¥</span>
                {summary ? Math.round(summary.total || 1284500).toLocaleString() : '1,284,500'}
              </div>
              <div style={{ fontSize: 12, marginTop: 10, color: 'rgba(255,255,255,.55)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ color: 'var(--green)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M7 17l10-10M17 7H7m10 0v10"/></svg>
                  18.4%
                </span>
                较上月
                <span style={{ marginLeft: 'auto', color: 'rgba(255,255,255,.8)', fontWeight: 600, fontSize: 11.5 }}>查看明细 ›</span>
              </div>
            </div>

            {/* 待对账 */}
            <KPICard
              icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>}
              iconBg="var(--amber-soft)" iconColor="var(--amber)"
              label="待对账交易" value={summary ? summary.wait : 3} unit="笔"
              desc="待关联贸易订单" action="查看 ›"
              onClick={() => goList('status=wait')}
            />

            {/* 异常 */}
            <KPICard
              icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>}
              iconBg="var(--sf-red-soft)" iconColor="var(--sf-red)"
              label="异常交易 · 需处理" value={summary ? summary.error : 4} unit="笔"
              desc="撮合异常待核实" action="立即处理 ›"
              alert onClick={() => goList('status=error')}
            />

            {/* 已完成 */}
            <KPICard
              icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M20 6L9 17l-5-5"/></svg>}
              iconBg="var(--green-soft)" iconColor="var(--green)"
              label="本月已完成对账" value={summary ? summary.matched : 21} unit="笔"
              desc={`共 ${summary ? summary.total : 32} 笔 · 占 ${summary ? Math.round(summary.matched / summary.total * 100) : 66}%`}
              action="查看已对账 ›"
              onClick={() => goList('status=matched')}
            />
          </div>

          {/* 多币种 */}
          <div className="reveal d4" style={{ background: 'var(--card)', borderRadius: 'var(--r-lg)', marginBottom: 16, boxShadow: 'var(--sh-1)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--line-soft)' }}>
              <h2 style={{ fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ink-0)' }}>
                多币种账户
                <span style={{ fontSize: 10.5, fontWeight: 700, padding: '3px 8px', borderRadius: 6, background: 'var(--ink-1)', color: '#fff', letterSpacing: '.4px' }}>4 个币种</span>
              </h2>
              <span style={{ fontSize: 12.5, color: 'var(--ink-2)', cursor: 'pointer', fontWeight: 500 }}>账户管理 ›</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, padding: '20px 22px' }}>
              {summary && Object.entries(ccyInfo).map(([ccy, info]) => {
                const ccyData = summary.byCurrency?.find(c => c.currency === ccy);
                return (
                  <CurrencyCard key={ccy} ccy={ccy} info={info} pending={ccyData?.pending || 0}
                    onClick={() => goList('currency=' + ccy)} />
                );
              })}
            </div>
          </div>

          {/* 双栏 */}
          <div className="reveal d5" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
            {/* 待处理 */}
            <div style={{ background: 'var(--card)', borderRadius: 'var(--r-lg)', boxShadow: 'var(--sh-1)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--line-soft)' }}>
                <h2 style={{ fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ink-0)' }}>
                  待处理事项
                  <span style={{ fontSize: 10.5, fontWeight: 700, padding: '3px 8px', borderRadius: 6, background: 'var(--sf-red)', color: '#fff', letterSpacing: '.4px' }}>11 项</span>
                </h2>
                <span style={{ fontSize: 12.5, color: 'var(--ink-2)', cursor: 'pointer', fontWeight: 500 }} onClick={() => goList('status=error')}>全部处理 ›</span>
              </div>
              <div style={{ padding: '6px 22px 14px' }}>
                {[
                  { color: 'red', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d11a2a" strokeWidth="2"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>, title: '2 笔交易到账金额与订单不符', desc: '涉及亚马逊、独立站订单 · 需核实差额', amt: '¥14,600', amtRed: true, filter: 'status=error' },
                  { color: 'red', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d11a2a" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>, title: '2 笔交易自动撮合失败', desc: '未找到匹配订单 · 需人工关联', amt: '¥11,200', amtRed: true, filter: 'status=error' },
                  { color: 'amber', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b06a0e" strokeWidth="2"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>, title: '3 笔交易待关联贸易订单', desc: 'B2B 外贸收款 · 需补充订单信息', amt: '¥201,000', filter: 'status=wait' },
                  { color: 'blue', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f56b0" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>, title: '4 笔交易预计今日到账', desc: '资金在途 · 可在明细中查看追踪', amt: '¥58,600', filter: 'status=transit' },
                ].map((item, i) => (
                  <TodoItem key={i} {...item} onClick={() => goList(item.filter)} />
                ))}
              </div>
            </div>

            {/* 撮合进度 */}
            <div style={{ background: 'var(--card)', borderRadius: 'var(--r-lg)', boxShadow: 'var(--sh-1)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--line-soft)' }}>
                <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-0)' }}>自动撮合进度</h2>
              </div>
              <MatchRing matched={summary?.matched || 25} total={summary?.total || 32} wait={summary?.wait || 3} error={summary?.error || 4} />
            </div>
          </div>

          {/* 快捷入口 */}
          <div style={{ height: 18 }} />
          <div className="reveal d5" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
            <QuickBtn primary icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>} title="开始对账" desc="核对本月交易" onClick={() => goList()} />
            <QuickBtn icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>} title="导出对账单" desc="适配主流 ERP 格式" onClick={() => show('对账单导出中 · 适配主流 ERP 格式')} />
            <QuickBtn icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>} title="查看全部交易" desc="本月 32 笔收款记录" onClick={() => goList()} />
            <QuickBtn ai icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H6a2 2 0 01-2-2v-1H3a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/><circle cx="8.5" cy="14.5" r="1.5" fill="currentColor"/><circle cx="15.5" cy="14.5" r="1.5" fill="currentColor"/></svg>} title="AI 对账助手" desc="用一句话查资金" onClick={() => show('AI 对账助手：试试问「这个月哪些交易还没对账」')} />
          </div>

        </div>
      </div>
      <Toast msg={msg} visible={visible} />
      <div style={{ position: 'fixed', right: 18, bottom: 14, fontSize: 11, color: 'var(--ink-4)', pointerEvents: 'none' }}>
        方案设计 <b style={{ color: 'var(--ink-3)', fontWeight: 600 }}>孙菲璠</b>
      </div>
    </>
  );
}

function KPICard({ icon, iconBg, iconColor, label, value, unit, desc, action, alert, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        background: alert ? 'linear-gradient(180deg,var(--sf-red-soft) 0%,#fff 60%)' : 'var(--card)',
        border: alert ? '1px solid var(--sf-red-line)' : 'none',
        borderRadius: 'var(--r-lg)', padding: '20px 22px', position: 'relative',
        overflow: 'hidden', cursor: 'pointer',
        boxShadow: 'var(--sh-1)',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all .2s',
      }}>
      <div style={{ fontSize: 12.5, color: alert ? '#a02029' : 'var(--ink-3)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500 }}>
        <span style={{ width: 24, height: 24, borderRadius: 7, background: iconBg, color: iconColor, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</span>
        {label}
      </div>
      <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-.8px', color: alert ? 'var(--sf-red)' : 'var(--ink-0)', fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
        {value}<span style={{ fontSize: 14, fontWeight: 500, color: alert ? '#a02029' : 'var(--ink-3)', marginLeft: 3 }}>{unit}</span>
      </div>
      <div style={{ fontSize: 12, marginTop: 10, color: alert ? '#a02029' : 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 6 }}>
        {desc}
        <span style={{ marginLeft: 'auto', color: alert ? 'var(--sf-red)' : 'var(--ink-2)', fontWeight: 600, fontSize: 11.5, opacity: hovered ? 1 : 0.65, transform: hovered ? 'translateX(2px)' : 'translateX(0)', transition: '.15s' }}>{action}</span>
      </div>
    </div>
  );
}

function CurrencyCard({ ccy, info, pending, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? 'var(--ink-3)' : 'var(--line)'}`,
        borderRadius: 'var(--r-md)', padding: '16px 17px', cursor: 'pointer',
        background: '#fff', overflow: 'hidden', position: 'relative',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 24px rgba(15,15,20,.06)' : 'none',
        transition: 'all .2s',
      }}>
      <div style={{ position: 'absolute', top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle at top right,${info.tint} 0%,transparent 70%)`, opacity: .5, pointerEvents: 'none' }} />
      {hovered && <span style={{ position: 'absolute', right: 14, top: 16, fontSize: 11, color: 'var(--ink-2)', fontWeight: 500, background: '#fff', padding: '2px 7px', borderRadius: 99, boxShadow: '0 0 0 1px var(--line)' }}>查看明细 ›</span>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, position: 'relative' }}>
        <div style={{ width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, background: '#fff', boxShadow: '0 0 0 1px var(--line),0 2px 6px rgba(0,0,0,.05)' }}>{info.flag}</div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700 }}>{ccy} {ccy === 'USD' ? '美元' : ccy === 'EUR' ? '欧元' : ccy === 'GBP' ? '英镑' : '日元'}</div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 1 }}>{info.name}</div>
        </div>
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-.6px', fontVariantNumeric: 'tabular-nums', color: 'var(--ink-0)' }}>
        <span style={{ fontSize: 14, color: 'var(--ink-3)', fontWeight: 600, marginRight: 2 }}>{info.sym}</span>{info.bal}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '1px dashed var(--line)' }}>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 500 }}>本月入账<b style={{ display: 'block', fontSize: 13, color: 'var(--ink-1)', fontWeight: 700, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{info.income}</b></div>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 500 }}>待对账<b style={{ display: 'block', fontSize: 13, fontWeight: 700, marginTop: 2, color: pending > 0 ? 'var(--amber)' : 'var(--ink-1)' }}>{pending} 笔</b></div>
      </div>
    </div>
  );
}

function TodoItem({ color, icon, title, desc, amt, amtRed, onClick }) {
  const [hovered, setHovered] = useState(false);
  const bgMap = { red: 'var(--sf-red-soft)', amber: 'var(--amber-soft)', blue: 'var(--blue-soft)' };
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--line-soft)', cursor: 'pointer', position: 'relative' }}>
      <div style={{ width: 38, height: 38, borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: bgMap[color] }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-1)' }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{desc}</div>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: amtRed ? 'var(--sf-red)' : 'var(--ink-0)' }}>{amt}</div>
      <span style={{ color: hovered ? 'var(--ink-1)' : 'var(--ink-4)', transition: '.15s', transform: hovered ? 'translateX(2px)' : 'translateX(0)' }}>›</span>
    </div>
  );
}

function MatchRing({ matched, total, wait, error }) {
  const pct = total > 0 ? Math.round(matched / total * 100) : 78;
  const circumference = 2 * Math.PI * 66;
  const offset = circumference * (1 - pct / 100);
  return (
    <div style={{ padding: 22, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: 160, height: 160 }}>
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f7a4d" />
              <stop offset="100%" stopColor="#34c08b" />
            </linearGradient>
          </defs>
          <circle cx="80" cy="80" r="66" fill="none" stroke="#eef0f2" strokeWidth="14" />
          <circle cx="80" cy="80" r="66" fill="none" stroke="url(#ringGrad)" strokeWidth="14"
            strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1.5, color: 'var(--ink-0)', fontVariantNumeric: 'tabular-nums' }}>{pct}<sub style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-3)' }}>%</sub></div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: -2, letterSpacing: '.3px' }}>自动撮合率</div>
        </div>
      </div>
      <div style={{ width: '100%', marginTop: 20 }}>
        {[{ color: '#0f7a4d', label: '系统自动撮合', val: matched + ' 笔' }, { color: '#b06a0e', label: '待人工关联', val: wait + ' 笔' }, { color: '#d11a2a', label: '撮合异常', val: error + ' 笔' }].map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: i < 2 ? '1px solid var(--line-soft)' : 'none' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: r.color, display: 'inline-block', flexShrink: 0 }} />
            <span style={{ fontSize: 12.5, color: 'var(--ink-2)', flex: 1 }}>{r.label}</span>
            <span style={{ fontSize: 13.5, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{r.val}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, width: '100%', background: 'var(--green-soft)', borderRadius: 10, padding: '12px 14px', fontSize: 11.5, color: '#0d6c43', lineHeight: 1.6, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d6c43" strokeWidth="2.2" style={{ flexShrink: 0, marginTop: 1 }}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
        <span>本月系统自动完成了 <b>{pct}%</b> 的对账工作，你只需聚焦处理 <b>{wait + error} 笔</b> 例外交易。</span>
      </div>
    </div>
  );
}

function QuickBtn({ primary, ai, icon, title, desc, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        background: primary ? 'linear-gradient(135deg,var(--sf-black) 0%,#1c1c20 100%)' : 'var(--card)',
        borderRadius: 'var(--r-md)', padding: '18px', display: 'flex', alignItems: 'center', gap: 14,
        cursor: 'pointer', boxShadow: 'var(--sh-1)', position: 'relative', overflow: 'hidden',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all .2s',
      }}>
      {primary && <div style={{ position: 'absolute', right: -10, bottom: -10, width: 90, height: 90, background: 'radial-gradient(circle,rgba(209,26,42,.3),transparent 70%)', pointerEvents: 'none' }} />}
      <div style={{ width: 42, height: 42, borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: primary ? 'var(--sf-red)' : ai ? 'linear-gradient(135deg,#d11a2a 0%,#ee5946 100%)' : 'var(--card-2)', color: primary || ai ? '#fff' : 'var(--ink-1)', boxShadow: primary ? '0 4px 12px rgba(209,26,42,.4)' : ai ? '0 4px 12px rgba(209,26,42,.32)' : 'none' }}>{icon}</div>
      <div>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: primary ? '#fff' : 'var(--ink-1)', letterSpacing: '-.1px' }}>{title}</div>
        <div style={{ fontSize: 11.5, color: primary ? 'rgba(255,255,255,.5)' : 'var(--ink-3)', marginTop: 2 }}>{desc}</div>
      </div>
    </div>
  );
}
