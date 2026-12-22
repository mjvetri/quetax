import { useState } from 'react';

const areas = [
  ['models', 'Foundation LLM & Custom Model Development'],
  ['agents', 'AI Agent Development'],
  ['systems', 'Agentic AI & Autonomous Systems Development'],
  ['assistants', 'Intelligent AI Assistant Development'],
];
const WHATSAPP = '916369078235';
const EMAIL = 'contact@quetax.com';

export default function ProjectBrief({ interest, onInterestChange }) {
  const [length, setLength] = useState(0);

  const submit = (event) => {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem('task');
    const brief = field.value.trim();
    if (brief.length < 8) {
      field.setCustomValidity('Please describe the task in at least eight characters.');
      field.reportValidity();
      return;
    }
    const area = areas.find(([key]) => key === interest)?.[1] ?? areas[0][1];
    const message = `Hello QUETAX team, I would like to discuss ${area}.\n\nProject brief:\n${brief}`;
    // Only construct a draft when the visitor selects a channel.
    const handoff = event.nativeEvent.submitter?.value === 'email'
      ? `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry - ' + area)}&body=${encodeURIComponent(message.replaceAll('\n', '\r\n'))}`
      : `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.location.assign(handoff);
  };

  return (
    <section id="brief" className="brief">
      <div className="wrap brief-grid">
        <div>
          <p className="eyebrow line-label">Start your AI project</p>
          <h2>Let’s make your<br />next idea <em>real.</em></h2>
          <p>Share what you’re exploring. We’ll use your note to start a practical conversation about the right approach, a first step, and what a useful pilot could look like.</p>
          <div className="brief-points" aria-label="Helpful details for your enquiry">
            <div><span>01</span><p>Who will use it?</p></div>
            <div><span>02</span><p>What should it help with?</p></div>
            <div><span>03</span><p>What would a good result be?</p></div>
          </div>
          <div className="contact-links">
            <a className="underlink" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello QUETAX team, I would like to talk to an AI expert.')}`}>Talk to an AI Expert</a>
            <a className="underlink" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello QUETAX team, I would like to request a custom project quote.')}`}>Request a Custom Quote</a>
          </div>
        </div>
        <form id="project-form" action="/contact/" onSubmit={submit}>
          <div className="form-intro">
            <span className="form-mark" aria-hidden="true">Q</span>
            <div className="form-heading"><p className="form-kicker">A good place to start</p><h3>Tell us what you have in mind.</h3></div>
          </div>
          <a className="form-whatsapp-number" href={`https://wa.me/${WHATSAPP}`} aria-label="Open WhatsApp chat with QUETAX at plus 91 63690 78235">
            <span className="online-dot" aria-hidden="true" /> WhatsApp <strong>+91 63690 78235</strong><span aria-hidden="true">{'\u2197'}</span>
          </a>
          <label htmlFor="interest">Project area</label>
          <select id="interest" value={interest ?? 'models'} onChange={(e) => onInterestChange(e.target.value)}>
            {areas.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
          <label htmlFor="task">What would you like to build?</label>
          {/* No name, so native form submission cannot put the note in the page URL. */}
          <textarea
            id="task" aria-describedby="brief-privacy" required minLength={8} maxLength={2400} rows={3}
            placeholder="Who is it for, what should it help with, and what would a good result look like?"
            onChange={(e) => { e.target.setCustomValidity(''); setLength(e.target.value.length); }}
          />
          <div className="brief-meta"><span id="brief-privacy">Leave out passwords, customer records and sensitive details.</span><span>{length}/2400</span></div>
          <button className="pill whatsapp-submit" type="submit" value="whatsapp" disabled={!interest}>
            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.8 9.8 0 0 0-8.36 14.92L2.3 22l5.23-1.37A9.96 9.96 0 0 0 12.04 22 10 10 0 0 0 12.04 2Zm0 18.2c-1.4 0-2.76-.37-3.95-1.08l-.28-.16-3.1.81.83-3.02-.18-.3A8.17 8.17 0 1 1 12.04 20.2Zm4.49-6.12c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.5-1.4-1.75-.14-.25-.02-.39.11-.52.12-.12.25-.3.37-.45.13-.15.17-.25.25-.42.09-.17.05-.32-.02-.45-.06-.13-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.42h-.49c-.17 0-.45.06-.68.32-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.52.61.19 1.16.16 1.6.1.49-.08 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z"/></svg>
            <span>Draft on WhatsApp</span>
            <span className="whatsapp-arrow" aria-hidden="true">{'\u2197'}</span>
          </button>
          <button className="pill email-submit" type="submit" value="email" disabled={!interest}>Draft by email</button>
          <p className="form-note">Your chosen app opens with the brief. Review and send it there, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> directly.</p>
        </form>
      </div>
    </section>
  );
}

