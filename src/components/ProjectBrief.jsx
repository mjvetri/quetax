import { useState } from 'react';

const areas = [
  ['models', 'Foundation LLM & Custom Model Development'],
  ['agents', 'AI Agent Development'],
  ['systems', 'Agentic AI & Autonomous Systems Development'],
  ['assistants', 'Intelligent AI Assistant Development'],
];
const EMAIL = 'contact@quetax.com';

export default function ProjectBrief({ interest, onInterestChange }) {
  const [task, setTask] = useState('');
  const [status, setStatus] = useState('');

  const submit = (event) => {
    event.preventDefault();
    const field = event.target.elements.task;
    const brief = task.trim();
    if (brief.length < 8) {
      field.setCustomValidity('Please describe the task in at least eight characters.');
      field.reportValidity();
      return;
    }
    const area = areas.find(([key]) => key === interest)[1];
    const subject = `QUETAX project enquiry | ${area}`;
    const body = `Hello QUETAX team,\n\nI would like to discuss ${area}.\n\nProject brief\n${brief}\n`;
    setStatus(`If your email app does not open, send your brief to ${EMAIL}.`);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="brief" className="brief">
      <div className="wrap brief-grid">
        <div>
          <p className="eyebrow line-label">Start your AI project</p>
          <h2>Which task should<br />your model <em>master?</em></h2>
          <p>Tell us who will use it, what goes in and what a good result looks like. QUETAX can use that brief to assess feasibility and scope a pilot.</p>
          <div className="contact-links">
            <a className="underlink" href={`mailto:${EMAIL}?subject=QUETAX%20%7C%20AI%20expert%20consultation`}>Talk to an AI Expert</a>
            <a className="underlink" href={`mailto:${EMAIL}?subject=QUETAX%20%7C%20Custom%20AI%20project%20quotation`}>Request a Custom Quote</a>
          </div>
        </div>
        <form id="project-form" onSubmit={submit}>
          <label htmlFor="interest">Project area</label>
          <select id="interest" value={interest} onChange={(e) => onInterestChange(e.target.value)}>
            {areas.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
          <label htmlFor="task">What would you like to build?</label>
          <textarea
            id="task" name="task" required minLength={8} maxLength={2400} rows={3}
            placeholder="For example, help our support team answer policy questions in English and Tamil."
            value={task}
            onChange={(e) => { e.target.setCustomValidity(''); setTask(e.target.value); }}
          />
          <button className="pill" type="submit">Prepare email brief</button>
          <p className="form-note">Opens a draft in your email app for you to review and send.</p>
          <p className="form-note" aria-live="polite">{status}</p>
        </form>
      </div>
    </section>
  );
}

