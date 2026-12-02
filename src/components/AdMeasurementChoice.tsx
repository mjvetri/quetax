import { useEffect, useState } from 'react';
import { configureMeasurement, consentKey, contactLink, measureContact, measurePage, savedChoice } from '../openaiMeasurement';

const pixelId = import.meta.env.VITE_OPENAI_ADS_PIXEL_ID?.trim()
  || document.querySelector<HTMLMetaElement>('meta[name="openai-ads-pixel-id"]')?.content.trim();

export function AdMeasurementChoice({ page }: { page: string }) {
  const [choice, setChoice] = useState(savedChoice);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!pixelId) return;
    configureMeasurement(pixelId, choice === 'allow');
    if (choice === 'allow') measurePage(page);
  }, [choice, page]);

  useEffect(() => {
    if (!pixelId) return;
    function sync(event: StorageEvent) {
      if (event.key === consentKey || event.key === null) {
        const next = savedChoice();
        configureMeasurement(pixelId, next === 'allow');
        setChoice(next);
      }
    }
    function click(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const action = contactLink(anchor.href);
      if (action) measureContact(action);
    }
    window.addEventListener('storage', sync);
    document.addEventListener('click', click, true);
    return () => {
      window.removeEventListener('storage', sync);
      document.removeEventListener('click', click, true);
    };
  }, []);

  if (!pixelId) return null;
  function choose(next: 'allow' | 'decline') {
    configureMeasurement(pixelId, next === 'allow');
    try { localStorage.setItem(consentKey, next); } catch { /* Use this tab's choice. */ }
    setChoice(next);
    setEditing(false);
  }
  if (choice && !editing) return <button className="relative z-10 block mx-auto my-2 text-sm text-white underline" onClick={() => setEditing(true)}>Ad privacy settings</button>;
  return <section aria-label="Optional ad measurement" className="relative z-10 mx-auto max-w-xl rounded-xl bg-white p-4 text-sm text-neutral-900 shadow">
    <p>Allow QUETAX to measure ChatGPT ad visits and enquiry actions? OpenAI uses browser identifiers and may match hashed contact details. You can change this choice here anytime.</p>
    <div className="mt-2 flex gap-3">{(['allow', 'decline'] as const).map(value =>
      <button key={value} className="rounded border px-3 py-1" onClick={() => choose(value)}>{value === 'allow' ? 'Allow' : 'Decline'}</button>)}</div>
  </section>;
}
