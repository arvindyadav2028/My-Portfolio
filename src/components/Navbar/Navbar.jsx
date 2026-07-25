import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES, PERSONAL } from '../../utils/constants';
import './Navbar.css';

// ─── Navbar (header.component) ────────────────────────────────────────────────
export function Navbar() {
  const location = useLocation();
  const p = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const isActive = (route) =>
    p === route || (route === ROUTES.HOME && p === '/') ? ' active' : '';

  return (
    <header data-bs-theme="dark" className="header-wrapper">
      <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-dark">
        <div className="container">

          {/* SVG rotating logo */}
          <Link to="/" className="navbar-brand">
            <span className="my-logo">
              <span className="logo-text">
                <div className="top-logo">arv</div>
                <div className="bottom-logo">ind</div>
              </span>
              <svg xmlLang="en" viewBox="0 0 500 500">
                <title>Circular Text Path</title>
                <defs>
                  <path
                    id="textcircle"
                    d="M250,400 a150,150 0 0,1 0,-300a150,150 0 0,1 0,300Z"
                    transform="rotate(12,250,250)"
                  />
                </defs>
                <g className="textcircle">
                  <text textLength="940">
                    <textPath xlinkHref="#textcircle" aria-label="Arvind Yadav" textLength="940">
                      {' | { Arvind } . { Yadav } . { Yadav } | '}
                    </textPath>
                  </text>
                </g>
              </svg>
            </span>
          </Link>

          <span className="email-id">
            <a href={`mailto:${PERSONAL.email}`}>{PERSONAL.email}</a>
          </span>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(o => !o)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={'collapse navbar-collapse' + (menuOpen ? ' show' : '')} id="navbarCollapse">
            <ul className="navbar-nav ms-auto mb-2 mb-md-0">
              <li className="nav-item">
                <Link className={'nav-link' + isActive(ROUTES.HOME)} aria-current="page" to={ROUTES.HOME}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className={'nav-link' + isActive(ROUTES.ABOUT)} to={ROUTES.ABOUT}>About</Link>
              </li>
              <li className="nav-item">
                <Link className={'nav-link' + isActive(ROUTES.EXPERIENCE)} to={ROUTES.EXPERIENCE}>Experience</Link>
              </li>
              <li className="nav-item">
                <Link className={'nav-link' + isActive(ROUTES.PORTFOLIO)} to={ROUTES.PORTFOLIO}>Work</Link>
              </li>
              <li className="nav-item">
                <Link className={'nav-link' + isActive(ROUTES.CERTIFICATIONS)} to={ROUTES.CERTIFICATIONS} onClick={closeMenu}>
                  Certifications
                </Link>
              </li>
              <li className="nav-item">
                <Link className={'nav-link' + isActive(ROUTES.CONTACT)} to={ROUTES.CONTACT}>Contact</Link>
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </header>
  );
}

// ─── Footer (footer.component) ────────────────────────────────────────────────
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer-container-wrapper">
      <div className="container">
        <p className="copyright"> Designed &amp; Built by Arvind Yadav © {year}</p>
      </div>
    </footer>
  );
}
