export const siteConfig = {
  name: 'V4 Softronic',
  tagline: 'Websites that earn trust before the first call.',
  phone: '923294574521',
  openingHours: [
    ['Mon – Thu', '10:00 – 19:00'],
    ['Friday', '10:00 – 13:00 · 15:00 – 19:00'],
    ['Saturday', '11:00 – 17:00'],
    ['Sunday', 'Closed']
  ],
  publicOrigin: import.meta.env.VITE_PUBLIC_ORIGIN || ''
};

export function whatsappUrl(message = 'Hello V4 Softronic, I would like to discuss a project.') {
  return `https://wa.me/${siteConfig.phone}?text=${encodeURIComponent(message)}`;
}

export function formatPKR(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return 'Ask us';
  return `PKR ${Math.round(Number(value)).toLocaleString('en-PK')}`;
}

export function domainLabel(name) {
  return name?.replace(/^https?:\/\//, '').replace(/\/$/, '').toLowerCase();
}

export async function apiRequest(path, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeout || 7000);
  try {
    const response = await fetch(path, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      signal: controller.signal,
      ...options
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(body.message || `Request failed (${response.status})`);
      error.code = body.code;
      error.status = response.status;
      throw error;
    }
    return body;
  } finally {
    clearTimeout(timeout);
  }
}

export function getStudioStatus(date = new Date()) {
  const pakistanHour = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: '2-digit', hour12: false }).format(date));
  const day = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', weekday: 'short' }).format(date);
  const open = ['Mon', 'Tue', 'Wed', 'Thu'].includes(day) ? pakistanHour >= 10 && pakistanHour < 19 : day === 'Fri' ? (pakistanHour >= 10 && pakistanHour < 13) || (pakistanHour >= 15 && pakistanHour < 19) : day === 'Sat' ? pakistanHour >= 11 && pakistanHour < 17 : false;
  return { open, label: open ? 'Open now' : 'Closed', detail: open ? 'Replies within one working day.' : 'Leave a note and we will reply soon.' };
}
