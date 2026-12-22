import '../styles/chrome.css';
const logo = '/quetax-mark-200.png';

const explore = [
  ['/services/', 'All services'],
  ['/work/', 'Examples'],
  ['/process/', 'Process'],
  ['/about/', 'About QUETAX'],
  ['/contact/', 'Contact'],
];
const offers = [
  ['/services/models/', 'Foundation LLM & custom models'],
  ['/services/agents/', 'AI agent development'],
  ['/services/systems/', 'Agentic AI systems'],
  ['/services/assistants/', 'Intelligent AI assistants'],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <a className="foot-logo" href="#top" aria-label="Back to top"><img src={logo} width="52" height="52" alt="QUETAX" /></a>
            <p className="foot-tag">Build Intelligence. Automate Complexity. Engineer the Future.</p>
            <a className="foot-cta" href="#brief">Start Your AI Project <span aria-hidden="true">→</span></a>
          </div>

          <nav className="foot-col" aria-label="Explore">
            <h2>Explore</h2>
            <ul>
              {explore.map(([href, label]) => <li key={label}><a href={href}>{label}</a></li>)}
              <li><a href="/de/leistungen/" hrefLang="de" lang="de">Leistungen auf Deutsch</a></li>
            </ul>
          </nav>

          <nav className="foot-col" aria-label="What we build">
            <h2>What we build</h2>
            <ul>{offers.map(([href, label]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
          </nav>

          <div className="foot-col">
            <h2>Contact</h2>
            <ul>
              <li><a href="mailto:contact@quetax.com">contact@quetax.com</a></li>
              <li><a href="https://wa.me/916369078235">WhatsApp · +91 63690 78235</a></li>
              <li><a href="https://quetax.com/">quetax.com</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <p>© {new Date().getFullYear()} QUETAX. All rights reserved.</p>
          <a href="#top" className="to-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

