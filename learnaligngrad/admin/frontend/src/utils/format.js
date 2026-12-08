export function formatInr(amount, symbol = '₹') {
  const num = Number(amount);
  if (!Number.isFinite(num)) return `${symbol}0`;
  return `${symbol}${num.toLocaleString('en-IN')}`;
}

export function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
