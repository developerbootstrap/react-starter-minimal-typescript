import { Outlet, Link } from 'react-router'
import './App.css'

const repoUrl = 'https://github.com/developerbootstrap/react-starter-minimal-typescript'

function App() {
  return (
    <div id="app">
      <nav className="navbar" aria-label="Main navigation">
        <div className="container">
          <Link to="/" className="navbar__brand">
            <img src="/vite.svg" alt="" className="navbar__logo" />
            React Starter
          </Link>

          <div className="navbar__nav">
            <Link to="/" className="navbar__link">
              Home
            </Link>
            <Link to="/about" className="navbar__link">
              About
            </Link>
            <a
              href="https://developerbootstrap.com"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__link navbar__link--external"
            >
              Developer Bootstrap
            </a>
          </div>
        </div>
      </nav>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__content">
            <div className="footer__section">
              <h2 className="footer__title">Minimal React + TypeScript Starter</h2>
              <p>A small, current base for a React application.</p>
            </div>

            <div className="footer__section">
              <h3>Links</h3>
              <ul className="footer__links">
                <li>
                  <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://developerbootstrap.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Developer Bootstrap
                  </a>
                </li>
                <li>
                  <a
                    href="https://developerbootstrap.com/support"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <p>&copy; 2026 Developer Bootstrap. MIT License.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
