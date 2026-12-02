type Command = (...args: unknown[]) => void;
declare global { interface Window { oaiq?: Command } }

export const consentKey = 'quetax.openaiAdsConsent.v1';
export function savedChoice(): string | null {
  try { return localStorage.getItem(consentKey); } catch { return null; }
}

let allowed = false;
let ready = false;
let loading = false;
let lastPage = '';
let pending: unknown[][] = [];

export function configureMeasurement(pixelId: string, grant: boolean) {
  allowed = Boolean(pixelId) && grant;
  if (!allowed) {
    pending = [];
    lastPage = '';
    window.oaiq?.('consent', false);
    return;
  }
  if (ready) {
    window.oaiq?.('consent', true);
    return;
  }
  if (loading) return;
  loading = true;
  const queue = Object.assign(function (...args: unknown[]) { queue.q.push(args); }, { q: [] as unknown[][] });
  window.oaiq ??= queue;
  window.oaiq('consent', false);
  window.oaiq('init', { pixelId });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';
  script.onload = () => {
    ready = true;
    loading = false;
    window.oaiq?.('consent', allowed);
    if (allowed) for (const args of pending) window.oaiq?.(...args);
    pending = [];
  };
  script.onerror = () => {
    loading = false;
    pending = [];
    lastPage = '';
    if (window.oaiq === queue) delete window.oaiq;
    script.remove();
  };
  document.head.appendChild(script);
}

function measure(name: string, data: object, customName?: string) {
  if (!allowed) return;
  const options = { event_id: crypto.randomUUID(), opt_out: true,
    ...(customName ? { custom_event_name: customName } : {}) };
  const args = ['measure', name, data, options];
  if (ready) window.oaiq?.(...args);
  else if (loading && pending.length < 64) pending.push(args);
}

export function measurePage(page: string) {
  if (!allowed || page === lastPage) return;
  lastPage = page;
  measure('page_viewed', { type: 'contents', contents: [{ id: page, content_type: 'page' }] });
}

export function measureContact(action: 'whatsapp_click' | 'contact_form_whatsapp_handoff' | 'contact_form_email_handoff' | 'email_click' | 'phone_click') {
  measure('custom', { type: 'custom' }, action);
}

export function contactLink(href: string) {
  if (href.startsWith('mailto:')) return 'email_click';
  if (href.startsWith('tel:')) return 'phone_click';
  if (href.startsWith('https://wa.me/') || href.startsWith('https://api.whatsapp.com/')) return 'whatsapp_click';
}
