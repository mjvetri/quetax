const logo = '/quetax-logo.png';

export default function Header() {
  return (
    <header className="topbar">
      <div className="wrap top-inner">
        <a className="brand" href="#top" aria-label="QUETAX home">
          <img src={logo} width="301" height="60" alt="QUETAX" />
        </a>
        <nav className="desktop-nav" aria-label="Page">
          <a href="#services">Model services</a>
          <a href="#catalogue">AI catalogue</a>
          <a href="#delivery">Engineering</a>
        </nav>
        <a className="pill header-cta" href="#brief">Start Your AI Project</a>
      </div>
    </header>
  );
}

