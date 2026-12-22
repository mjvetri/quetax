import OfferList from './OfferList.jsx';
import { agentCategories } from '../data/services.js';

export default function AgentCatalogue({ onPick }) {
  return (
    <section id="catalogue" className="dark">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow line-label">Next-generation AI development &amp; engineering services</p>
            <h2>What else can<br />we <em>build for you?</em></h2>
          </div>
          <p>A model interprets information. An agent can act on it. A coordinated workflow connects several steps, while an assistant gives people a way to interact with the system.</p>
        </div>
        {agentCategories.map((c) => (
          <details className="cat-details" id={c.id} key={c.id}>
            <summary>
              <span><span className="eyebrow">{c.count}</span><span className="cat-name">{c.name}</span></span>
              <span className="pm" aria-hidden="true" />
            </summary>
            <div className="cat-expanded">
              <p className="lead-sm">{c.lead}</p>
              <p><a href={`/services/${c.interest}/`}>Explore {c.name}</a></p>
              <p className="example"><strong>Example build</strong> {c.example}</p>
              <div className="cat-cols">
                {c.columns.map((col) => (
                  <section key={col.title}><h3>{col.title}</h3><OfferList services={col.services} /></section>
                ))}
              </div>
              <a className="pill light-pill" href="#brief" onClick={() => onPick(c.interest)}>{c.cta}</a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

