const docs = [
  {
    title: 'Vision',
    path: 'docs/vision/VISION.md',
    desc: 'Purpose, problem statement, desired properties and success criteria.',
  },
  {
    title: 'Principles',
    path: 'docs/vision/PRINCIPLES.md',
    desc: 'Fourteen design principles that constrain architecture and implementation.',
  },
  {
    title: 'Architecture',
    path: 'docs/architecture/ARCHITECTURE.md',
    desc: 'System model, logical layers, trust boundaries, failure model and open decisions.',
  },
  {
    title: 'Threat model',
    path: 'docs/security/THREAT-MODEL.md',
    desc: 'Security assumptions and threat analysis.',
  },
  {
    title: 'Governance',
    path: 'docs/governance/GOVERNANCE.md',
    desc: 'How shared standards and project decisions are made.',
  },
  {
    title: 'Roadmap',
    path: 'docs/roadmap/ROADMAP.md',
    desc: 'Phased milestones from architecture baseline to operational maturity.',
  },
  {
    title: 'Contributing',
    path: 'CONTRIBUTING.md',
    desc: 'How to participate in the project.',
  },
  {
    title: 'Security policy',
    path: 'SECURITY.md',
    desc: 'How to report security issues.',
  },
]

export default function Docs() {
  return (
    <section className="container page">
      <span className="badge">Documentation</span>
      <h1 className="page-title">Documentation</h1>
      <p className="page-lead">
        All project documentation lives in the repository. Links below point to
        the source on GitHub.
      </p>

      <div className="grid-2">
        {docs.map((doc) => (
          <a
            key={doc.path}
            href={`https://github.com/Trytonottry/ofn/blob/main/${doc.path}`}
            target="_blank"
            rel="noopener noreferrer"
            className="card doc-card"
          >
            <h3>{doc.title}</h3>
            <p>{doc.desc}</p>
            <span className="doc-link">View on GitHub →</span>
          </a>
        ))}
      </div>

      <div className="content-block" style={{ marginTop: '2.5rem' }}>
        <h2>License</h2>
        <p>
          OFN is licensed under the{' '}
          <a
            href="https://github.com/Trytonottry/ofn/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
          >
            MIT License
          </a>
          .
        </p>
      </div>
    </section>
  )
}
