import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Topbar from '../components/Topbar';
import { fetchTransactionById } from '../api/transactions';

const STATUS_MAP = {
  matched: { label: '已对账', color: '#0f7a4d', bg: '#e8f5ee', desc: '交易已成功与订单撮合，对账完成。' },
  error:   { label: '撮合异常', color: '#d11a2a', bg: '#fdf2f3', desc: '系统自动撮合失败，请人工核实并关联订单。' },
  wait:    { label: '待关联', color: '#b06a0e', bg: '#fbf2dc', desc: '收款已到账，等待关联贸易订单。' },
  transit: { label: '在途', color: '#1f56b0', bg: '#e9f0fa', desc: '资金正在结算中，预计今日到账。' },
};

const CCY_SYM = { USD: '$', EUR: '€', GBP: '£', JPY: '¥' };

export default function TransactionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [txn, setTxn] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionDone, setActionDone] = useState(false);

  useEffect(() => {
    fetchTransactionById(id).then(data => { setTxn(data); setLoading(false); });
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Topbar crumb="对账中心" sub="交易详情" />
      <div style={{ padding: 60, textAlign: 'center', color: 'var(--ink-3)' }}>加载中...</div>
    </div>
  );

  if (!txn) return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Topbar crumb="对账中心" sub="交易详情" />
      <div style={{ padding: 60, textAlign: 'center', color: 'var(--ink-3)' }}>交易不存在</div>
    </div>
  );

  const s = STATUS_MAP[txn.status];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
      <Topbar crumb="对账明细" sub="交易详情" />
      <div style={{ padding: '28px 32px 44px', overflowY: 'auto' }}>

        {/* 页头 */}
        <div className="reveal d1" style={{ marginBottom: 24, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <button onClick={() => navigate('/list')} style={{ fontSize: 13, color: 'var(--ink-2)', background: '#fff', border: '1px solid var(--line)', borderRadius: 9, padding: '6px 14px', cursor: 'pointer', fontWeight: 500 }}>← 返回明细</button>
              <span style={{ fontSize: 13, color: 'var(--ink-4)' }}>·</span>
              <span style={{ fontSize: 13, color: 'var(--ink-3)', fontFamily: 'monospace' }}>{txn.id}</span>
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-.4px', color: 'var(--ink-0)' }}>
              {txn.platform} 收款详情
            </h1>
            <p style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 5 }}>{txn.date} · {txn.currency} 账户</p>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, padding: '5px 12px', borderRadius: 99, background: s.bg, color: s.color, whiteSpace: 'nowrap', marginTop: 8 }}>{s.label}</span>
        </div>

        {/* 金额大卡 */}
        <div className="reveal d2" style={{ background: 'linear-gradient(135deg,#0c0c0e 0%,#1a1a1f 100%)', borderRadius: 'var(--r-lg)', padding: '28px 32px', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -30, top: -30, width: 200, height: 200, background: 'radial-gradient(circle,rgba(209,26,42,.25) 0%,transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,.5)', marginBottom: 10 }}>到账金额</div>
          <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: -2, color: '#fff', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
            <span style={{ fontSize: 24, fontWeight: 600, color: 'rgba(255,255,255,.5)', marginRight: 6 }}>{CCY_SYM[txn.currency]}</span>
            {txn.amount.toLocaleString()}
          </div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,.4)', marginTop: 10 }}>
            折合人民币 <span style={{ color: 'rgba(255,255,255,.7)', fontWeight: 600 }}>¥{txn.amountCNY.toLocaleString()}</span>
          </div>
        </div>

        {/* 详情 + 操作 两列 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

          {/* 交易信息 */}
          <div className="reveal d3" style={{ background: 'var(--card)', borderRadius: 'var(--r-lg)', boxShadow: 'var(--sh-1)', overflow: 'hidden' }}>
            <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--line-soft)', fontSize: 15, fontWeight: 700, color: 'var(--ink-0)' }}>交易信息</div>
            <div style={{ padding: '6px 22px 18px' }}>
              {[
                { label: '交易编号', value: txn.id },
                { label: '收款平台', value: txn.platform },
                { label: '币种', value: txn.currency },
                { label: '到账日期', value: txn.date },
                { label: '关联订单', value: txn.orderId || '暂无' },
                { label: '状态说明', value: s.desc },
              ].map((row, i) => (
                <div key={i} style={{ display: 'flex', padding: '13px 0', borderBottom: i < 5 ? '1px solid var(--line-soft)' : 'none', gap: 16 }}>
                  <span style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500, minWidth: 80, flexShrink: 0 }}>{row.label}</span>
                  <span style={{ fontSize: 13, color: 'var(--ink-1)', fontWeight: 500, fontFamily: row.label === '交易编号' ? 'monospace' : 'inherit' }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 操作区 */}
          <div className="reveal d4">
            {/* 状态提示 */}
            <div style={{ background: s.bg, borderRadius: 'var(--r-lg)', padding: '18px 22px', marginBottom: 14, border: `1px solid ${s.color}22` }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: s.color, marginBottom: 6 }}>{s.label} · 处理说明</div>
              <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.7 }}>{s.desc}</div>
              {txn.note && <div style={{ marginTop: 10, fontSize: 12.5, color: s.color, fontWeight: 600 }}>备注：{txn.note}</div>}
            </div>

            {/* 操作按钮 */}
            {txn.status !== 'matched' && (
              <div style={{ background: 'var(--card)', borderRadius: 'var(--r-lg)', boxShadow: 'var(--sh-1)', padding: '18px 22px' }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-0)', marginBottom: 14 }}>处理操作</div>
                {!actionDone ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {(txn.status === 'wait' || txn.status === 'error') && (
                      <button onClick={() => setActionDone(true)}
                        style={{ padding: '12px 20px', background: 'var(--sf-red)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer', textAlign: 'left', boxShadow: '0 4px 12px rgba(209,26,42,.3)', transition: '.15s' }}>
                        人工关联订单 →
                      </button>
                    )}
                    {txn.status === 'error' && (
                      <button onClick={() => setActionDone(true)}
                        style={{ padding: '12px 20px', background: '#fff', color: 'var(--ink-1)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', textAlign: 'left', transition: '.15s' }}>
                        标记为差额已处理
                      </button>
                    )}
                    {txn.status === 'transit' && (
                      <button onClick={() => setActionDone(true)}
                        style={{ padding: '12px 20px', background: '#fff', color: 'var(--ink-1)', border: '1px solid var(--line)', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', textAlign: 'left', transition: '.15s' }}>
                        手动确认已到账
                      </button>
                    )}
                  </div>
                ) : (
                  <div style={{ padding: '16px', background: 'var(--green-soft)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                    </span>
                    <span style={{ fontSize: 13.5, color: '#0d6c43', fontWeight: 600 }}>操作已提交，等待系统确认</span>
                  </div>
                )}
              </div>
            )}

            {txn.status === 'matched' && (
              <div style={{ background: 'var(--card)', borderRadius: 'var(--r-lg)', boxShadow: 'var(--sh-1)', padding: '18px 22px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--green-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                  </span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--green)' }}>对账完成</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>关联订单：{txn.orderId}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
