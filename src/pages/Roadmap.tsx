const phases = [
  {
    id: 0,
    title: 'Architecture baseline',
    status: 'current',
    goal: 'Agree on purpose, constraints, threat assumptions and project process.',
    deliverables: [
      'Vision and design principles',
      'Conceptual architecture',
      'Initial threat model',
      'Governance proposal',
      'Explicit non-goals and open decisions',
    ],
  },
  {
    id: 1,
    title: 'Requirements and protocol boundaries',
    status: 'planned',
    goal: 'Turn the conceptual model into testable requirements.',
    deliverables: [
      'Terminology and domain model',
      'Identity and key lifecycle requirements',
      'Discovery and peering requirements',
      'Route and service announcement requirements',
      'Trust and authorization model',
      'Failure and partition requirements',
    ],
  },
  {
    id: 2,
    title: 'Two-domain prototype',
    status: 'planned',
    goal: 'Demonstrate a minimal federation between independently administered domains.',
    deliverables: [
      'Two domains, each with multiple nodes',
      'Domain-controlled signing keys',
      'Signed, expiring domain and service metadata',
      'Explicit peering and local policy',
      'One authenticated test service',
      'Local operation during inter-domain disconnection',
    ],
  },
  {
    id: 3,
    title: 'Routing and transport resilience',
    status: 'planned',
    goal: 'Validate multi-path connectivity and controlled route exchange.',
    deliverables: [
      'Evaluated routing approach',
      'Route import/export policy',
      'Path failure and recovery tests',
      'IPv4/IPv6 behavior documented',
      'Operational telemetry and diagnostics',
    ],
  },
  {
    id: 4,
    title: 'Resource discovery and service federation',
    status: 'planned',
    goal: 'Publish and access selected resources across domains.',
    deliverables: [
      'Versioned service metadata',
      'Service authentication and authorization',
      'Resource ownership and replication policy',
      'Cache and integrity behavior where required',
    ],
  },
  {
    id: 5,
    title: 'Interoperability and independent implementations',
    status: 'planned',
    goal: 'Demonstrate that specifications are not tied to one implementation.',
    deliverables: [
      'Protocol conformance tests',
      'Test vectors and reference fixtures',
      'Independent implementation or external interoperability exercise',
      'Compatibility and upgrade guidance',
    ],
  },
  {
    id: 6,
    title: 'Operational maturity',
    status: 'planned',
    goal: 'Make deployments maintainable by communities.',
    deliverables: [
      'Upgrade and rollback procedures',
      'Backup and recovery guidance',
      'Monitoring and incident response',
      'Security review and disclosure process',
      'Governance charter',
    ],
  },
]

export default function Roadmap() {
  return (
    <section className="container page">
      <span className="badge">Roadmap</span>
      <h1 className="page-title">Roadmap</h1>
      <p className="page-lead">
        Proposed sequence. Milestones are acceptance-based, not calendar commitments.
        Only Phase 0 documentation is currently being established.
      </p>

      <div className="roadmap">
        {phases.map((phase) => (
          <div
            key={phase.id}
            className={`card roadmap-card ${phase.status === 'current' ? 'current' : ''}`}
          >
            <div className="roadmap-header">
              <span className="phase-label">Phase {phase.id}</span>
              {phase.status === 'current' && (
                <span className="badge">Current</span>
              )}
            </div>
            <h3>{phase.title}</h3>
            <p className="goal">{phase.goal}</p>
            <ul>
              {phase.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="content-block note" style={{ marginTop: '2.5rem' }}>
        <h2>Explicitly deferred</h2>
        <p>Out of scope until justified by demonstrated requirements:</p>
        <ul>
          <li>Global public routing</li>
          <li>A new IP stack</li>
          <li>Custom cryptographic primitives</li>
          <li>Blockchain or token-based governance</li>
          <li>Mandatory global identity or naming services</li>
          <li>Universal distributed storage</li>
          <li>Automatic trust or reputation scoring</li>
          <li>Large-scale anonymity claims</li>
        </ul>
      </div>
    </section>
  )
}
