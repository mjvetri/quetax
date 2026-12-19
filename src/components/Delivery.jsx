import { engineering } from '../data/services.js';

export default function Delivery() {
  return (
    <section id="delivery" className="wrap delivery">
      <div>
        <p className="eyebrow line-label">Delivery capabilities</p>
        <h2>End-to-end<br /><em>AI engineering.</em></h2>
        <p className="quiet">Bring us a business outcome and a representative example. We can scope the data, integration work and tests your pilot will need.</p>
      </div>
      <div className="delivery-work">
        <ol className="delivery-steps" aria-label="Project path">
          <li><span>01</span><div><strong>Scope the problem</strong><p>Agree on users, inputs and a useful outcome.</p></div></li>
          <li><span>02</span><div><strong>Test the approach</strong><p>Evaluate a representative workflow before expanding it.</p></div></li>
          <li><span>03</span><div><strong>Integrate and improve</strong><p>Connect it to your systems and monitor how it performs.</p></div></li>
        </ol>
        <h3 className="engineering-title">Engineering capabilities</h3>
        <ul className="engineering">
          {engineering.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </section>
  );
}

