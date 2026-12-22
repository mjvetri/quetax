import { useState } from 'react';
import OfferList from './OfferList.jsx';
import { modelGroups } from '../data/services.js';

const filters = [['all', 'All services'], ...modelGroups.map((g) => [g.id, g.title])];

export default function ModelCatalogue() {
  const [filter, setFilter] = useState('all');
  const visible = modelGroups.filter((g) => filter === 'all' || g.id === filter);
  const count = visible.reduce((n, g) => n + g.services.length, 0);

  return (
    <section id="services" className="service-catalogue">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow line-label">Foundation model services</p>
            <h2>The model development <em>catalogue.</em></h2>
          </div>
          <p>Explore 15 ways to shape a model, from architecture and training through deployment and day-to-day operations. <a href="/services/models/">Read the model guide</a>.</p>
        </div>
        <div className="filter-row" role="group" aria-label="Filter model services">
          {filters.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
        <p className="sr" aria-live="polite">{count} model services shown.</p>
        {visible.map((g) => (
          <section className="model-group" key={g.id}>
            <div className="group-caption"><h3>{g.title}</h3><p>{g.caption}</p></div>
            <OfferList services={g.services} />
          </section>
        ))}
      </div>
    </section>
  );
}

