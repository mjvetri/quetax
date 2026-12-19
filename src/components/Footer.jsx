const logo = '/quetax-logo.png';

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <a className="brand" href="#top" aria-label="Back to top"><img src={logo} alt="QUETAX" width="301" height="60" /></a>
        <p className="tagline">Build Intelligence. Automate Complexity. Engineer the Future.</p>
        <a href="https://quetax.com/">quetax.com</a>
        <a href="mailto:contact@quetax.com">contact@quetax.com</a>
      </div>
    </footer>
  );
}

