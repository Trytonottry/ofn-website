import { Link, Outlet, useLocation } from 'react-router-dom'
import './Layout.css'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/vision', label: 'Vision' },
  { path: '/architecture', label: 'Architecture' },
  { path: '/principles', label: 'Principles' },
  { path: '/roadmap', label: 'Roadmap' },
  { path: '/docs', label: 'Docs' },
]

export default function Layout() {
  const location = useLocation()

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            <span className="logo-mark">◇</span>
            <span className="logo-text">OFN</span>
          </Link>
          <nav className="nav">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={location.pathname === item.path ? 'nav-link active' : 'nav-link'}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href="https://github.com/Trytonottry/ofn"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary github-btn"
          >
            GitHub
          </a>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="logo-mark">◇</span> Open Federation Network
          </div>
          <p className="footer-note">
            Architecture baseline · MIT License ·{' '}
            <a href="https://github.com/Trytonottry/ofn" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}
