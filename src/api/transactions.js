const BASE = import.meta.env.BASE_URL;

export async function fetchTransactions(filters = {}) {
  const res = await fetch(`${BASE}data/transactions.json`);
  const data = await res.json();

  let result = [...data];

  if (filters.status) {
    const statuses = filters.status.split(',');
    result = result.filter(t => statuses.includes(t.status));
  }
  if (filters.currency) {
    result = result.filter(t => t.currency === filters.currency);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(t =>
      t.id.toLowerCase().includes(q) ||
      t.platform.toLowerCase().includes(q) ||
      t.orderId.toLowerCase().includes(q)
    );
  }

  return result;
}

export async function fetchTransactionById(id) {
  const res = await fetch(`${BASE}data/transactions.json`);
  const data = await res.json();
  return data.find(t => t.id === id) || null;
}

export async function fetchSummary() {
  const res = await fetch(`${BASE}data/transactions.json`);
  const data = await res.json();

  const total = data.reduce((s, t) => s + t.amountCNY, 0);
  const matched = data.filter(t => t.status === 'matched').length;
  const error = data.filter(t => t.status === 'error').length;
  const wait = data.filter(t => t.status === 'wait').length;
  const transit = data.filter(t => t.status === 'transit').length;

  const byCurrency = ['USD', 'EUR', 'GBP', 'JPY'].map(ccy => {
    const txns = data.filter(t => t.currency === ccy);
    return {
      currency: ccy,
      balance: txns.reduce((s, t) => s + t.amount, 0),
      pending: txns.filter(t => t.status === 'wait' || t.status === 'error').length,
    };
  });

  return { total, matched, error, wait, transit, total: data.length, byCurrency };
}
