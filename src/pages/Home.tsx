import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <span className="badge">Architecture baseline</span>
          <h1>
            Open Federation Network
          </h1>
          <p className="hero-lead">
            An open-source architecture for interconnecting independently operated
            network domains through interoperable protocols — without a mandatory
            global authority.
          </p>
          <div className="hero-actions">
            <Link to="/vision" className="btn btn-primary">
              Explore the Vision
            </Link>
            <a
              href="https://github.com/Trytonottry/ofn"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              View on GitHub
            </a>
          </div>
        </div>
        <div className="hero-glow" aria-hidden="true" />
      </section>

      <section className="container">
        <h2 className="section-title">What is OFN?</h2>
        <p className="section-subtitle">
          OFN supports a federation of autonomous network domains. Each domain
          controls its own infrastructure, identities, resources and policies.
          Domains may establish selective connectivity without delegating
          administrative control.
        </p>

        <div className="grid-3">
          <div className="card">
            <div className="card-icon">⬡</div>
            <h3>Autonomy by default</h3>
            <p>
              Every domain owns its infrastructure, local identity policy,
              resources and operational lifecycle. Federation does not transfer
              administrative authority.
            </p>
          </div>
          <div className="card">
            <div className="card-icon">⇄</div>
            <h3>Selective federation</h3>
            <p>
              Domains discover and interconnect on their own terms. Reachability,
              trust and authorization remain separate decisions.
            </p>
          </div>
          <div className="card">
            <div className="card-icon">◎</div>
            <h3>Local-first</h3>
            <p>
              Useful local operation continues during loss of external
              connectivity. No mandatory global coordinator or directory.
            </p>
          </div>
        </div>
      </section>

      <section className="container alt-bg">
        <h2 className="section-title">Architectural layers</h2>
        <p className="section-subtitle">
          OFN separates concerns into clear layers so each can evolve and be
          implemented independently.
        </p>
        <div className="layers">
          {[
            { name: 'Applications', desc: 'Messaging, repositories, collaboration and other services' },
            { name: 'Resources', desc: 'Publication and controlled access to services and content' },
            { name: 'Federation', desc: 'Domain discovery, peering, route & service announcements' },
            { name: 'Identity & Trust', desc: 'Keys, pseudonyms, credentials and scoped trust decisions' },
            { name: 'Network', desc: 'Addressing, reachability and routing within and between domains' },
            { name: 'Transport', desc: 'Physical and logical connectivity using available technologies' },
          ].map((layer, i) => (
            <div key={layer.name} className="layer" style={{ animationDelay: `${i * 0.05}s` }}>
              <span className="layer-num">{6 - i}</span>
              <div>
                <strong>{layer.name}</strong>
                <p>{layer.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/architecture" className="btn btn-secondary">
            Full architecture →
          </Link>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">Project status</h2>
        <div className="status-card card">
          <p>
            <strong>Current phase:</strong> Architecture baseline (Phase 0)
          </p>
          <p>
            OFN is a design project. No production-ready protocol implementation
            is currently claimed. The initial milestone is documentation and
            architecture validation.
          </p>
          <Link to="/roadmap" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
            View Roadmap
          </Link>
        </div>
      </section>
    </>
  )
}
