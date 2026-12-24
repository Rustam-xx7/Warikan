export function formatINR(amount: number, showDecimals = false): string {
  const abs = Math.abs(amount);
  const formatted = showDecimals
    ? abs.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : Math.round(abs).toLocaleString('en-IN');
  return `₹${formatted}`;
}

export function formatSignedINR(amount: number, showDecimals = false): string {
  const prefix = amount > 0 ? '+' : amount < 0 ? '-' : '';
  return `${prefix}${formatINR(amount, showDecimals)}`;
}

export function getCurrencySymbol(currency: 'INR' | 'USD' | 'EUR'): string {
  if (currency === 'USD') return '$';
  if (currency === 'EUR') return '€';
  return '₹';
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return 'WK';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function generateRoomCode(name: string): string {
  const clean = name.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 3) || 'NST';
  const digits = name.match(/\d{3}/)?.[0] || String(Math.floor(100 + Math.random() * 899));
  return `${clean}-${digits}`;
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
