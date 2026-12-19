export default function Hero({ onPick }) {
  return (
    <section className="hero">
      <div className="hero-art" role="img" aria-label="Abstract amber glass forms around a common core">
        <div className="glass-core" aria-hidden="true"><span /><span /><span /><span /><span /></div>
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow line-label">QUETAX AI Engineering</p>
          <h1>Foundation LLM <span className="amp">&amp;</span><br /><em>Custom Model</em><br />Development</h1>
          <p className="hero-sub">Train a large language model (LLM) from scratch or fine-tune an existing one on your business data. Adapt it to your industry’s terminology, the languages your customers speak and the documents, images or audio your teams use.</p>
          <div className="hero-actions">
            <a className="pill" href="#brief" onClick={() => onPick('models')}>Build Your Custom AI Model</a>
            <a className="underlink" href="#services">Explore model services</a>
          </div>
        </div>
      </div>
    </section>
  );
}

