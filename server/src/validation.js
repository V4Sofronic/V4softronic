export function text(value, max = 4000) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export function email(value) {
  const valueText = text(value, 180).toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valueText) ? valueText : '';
}

export function safeSlug(value) {
  return text(value, 63).toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/^-+|-+$/g, '');
}

export function validDomain(value) {
  const domain = text(value, 253).toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
  return /^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain) ? domain : '';
}

export function hasHoneypot(body) {
  return Boolean(text(body?.honeypot, 100));
}
