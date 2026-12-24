import { Link, useNavigate } from 'react-router'

export default function NotFoundView() {
  const navigate = useNavigate()
  const canGoBack = window.history.length > 1

  return (
    <div className="not-found">
      <div className="container">
        <div className="not-found__content">
          <div className="not-found__icon">
            <span className="not-found__number">404</span>
          </div>

          <h1 className="not-found__title">Page Not Found</h1>

          <p className="not-found__description">
            The page you're looking for doesn't exist or has been moved.
          </p>

          <div className="not-found__actions">
            <Link to="/" className="btn btn--primary">
              Go Home
            </Link>

            <button
              type="button"
              className="btn btn--outline"
              disabled={!canGoBack}
              onClick={() => navigate(-1)}
            >
              Go Back
            </button>
          </div>

          <div className="not-found__suggestions">
            <h2>You might be looking for:</h2>
            <ul className="not-found__links">
              <li>
                <Link to="/">Home Page</Link>
              </li>
              <li>
                <Link to="/about">About This Starter</Link>
              </li>
              <li>
                <a href="https://developerbootstrap.com" target="_blank" rel="noopener noreferrer">
                  Developer Bootstrap
                </a>
              </li>
            </ul>
          </div>

          <div className="not-found__help">
            <p>
              Need help? Visit{' '}
              <a
                href="https://developerbootstrap.com/support"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                Developer Bootstrap support
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
