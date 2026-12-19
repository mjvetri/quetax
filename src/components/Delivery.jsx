import { engineering } from '../data/services.js';

export default function Delivery() {
  return (
    <section id="delivery" className="wrap delivery">
      <div>
        <p className="eyebrow line-label">Delivery capabilities</p>
        <h2>End-to-end<br /><em>AI engineering.</em></h2>
        <p className="quiet">Bring us a business outcome and a representative example. We can scope the data, integration work and tests your pilot will need.</p>
      </div>
      <ul className="engineering">
        {engineering.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}

