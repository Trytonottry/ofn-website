const principles = [
  {
    num: 1,
    title: 'Autonomy by default',
    text: 'A domain owns its infrastructure, local identity policy, resources, admission decisions and operational lifecycle. Federation does not transfer administrative authority.',
  },
  {
    num: 2,
    title: 'No mandatory global coordinator',
    text: 'No single service should be required for all domains to identify themselves, resolve every name, exchange every route or continue local operation. Optional shared services may exist, but alternatives and failure behavior must be documented.',
  },
  {
    num: 3,
    title: 'Reachability is not trust',
    text: 'A route proves, at most, that a path may exist. It does not establish that the remote domain is trustworthy or that a resource is authorized. Routing, authentication, trust and authorization are separate decisions.',
  },
  {
    num: 4,
    title: 'Scoped trust',
    text: 'Trust should be explicit, contextual and revocable. A domain may trust another domain to carry a specific route or serve a specific resource without trusting its users, governance or other announcements.',
  },
  {
    num: 5,
    title: 'Pseudonymity without false anonymity claims',
    text: 'Cryptographic identifiers need not contain civil identity. However, identifiers, network metadata, usage patterns and relationships can be correlated. Implementations must document metadata exposure and avoid promising anonymity.',
  },
  {
    num: 6,
    title: 'Local-first operation',
    text: 'A domain should retain local name resolution, identity verification material, essential service discovery and locally hosted services during loss of external connectivity, to the extent practical.',
  },
  {
    num: 7,
    title: 'Hybrid transport',
    text: 'The architecture must not assume a single physical medium or provider. Transport adaptation should be separated from federation semantics.',
  },
  {
    num: 8,
    title: 'Minimize data',
    text: 'Collect and retain only data required for a stated operational or security purpose. Define retention, access and deletion policies. Avoid a universal user activity database.',
  },
  {
    num: 9,
    title: 'Open specifications and independent implementations',
    text: 'Protocol behavior must be documented sufficiently for independent implementation. Interoperability tests should validate behavior rather than require one codebase.',
  },
  {
    num: 10,
    title: 'Prefer existing standards',
    text: 'Reuse established networking, cryptographic and serialization standards where they satisfy requirements. New protocol elements require a documented problem statement and comparison with existing alternatives.',
  },
  {
    num: 11,
    title: 'Fail safely and visibly',
    text: 'Invalid signatures, expired announcements, policy violations and ambiguous authorization must not silently become trusted state. Failures should be observable without collecting unnecessary personal data.',
  },
  {
    num: 12,
    title: 'Operational simplicity',
    text: 'Every subsystem creates maintenance, upgrade, monitoring and incident-response costs. Add components only when a demonstrated requirement justifies them.',
  },
  {
    num: 13,
    title: 'Community governance with local sovereignty',
    text: 'Shared standards should be developed transparently. Communities retain control over their own deployments and may decline protocol extensions or federation relationships.',
  },
  {
    num: 14,
    title: 'Incremental deployment',
    text: 'A useful local deployment must not depend on global adoption. Compatibility and migration paths should be considered from the beginning.',
  },
]

export default function Principles() {
  return (
    <section className="container page">
      <span className="badge">Principles</span>
      <h1 className="page-title">Design Principles</h1>
      <p className="page-lead">
        These principles guide architecture and implementation. They are constraints
        for evaluating proposals, not claims that the current project already satisfies them.
      </p>

      <div className="principles-list">
        {principles.map((p) => (
          <div key={p.num} className="card principle-card">
            <div className="principle-num">{p.num}</div>
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
