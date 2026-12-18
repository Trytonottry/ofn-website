export default function Architecture() {
  return (
    <section className="container page">
      <span className="badge">Architecture</span>
      <h1 className="page-title">Architecture</h1>
      <p className="page-lead">
        Conceptual baseline — not a protocol specification. OFN consists of
        independently administered network domains connected through explicitly
        configured or discovered federation relationships.
      </p>

      <div className="content-block">
        <h2>System model</h2>
        <p>
          A domain may contain one or more routers, service nodes, user devices
          and local infrastructure services. A domain can operate without
          participating in any federation.
        </p>
        <p>
          A federation relationship is a policy-controlled agreement to exchange
          selected information or provide selected services. It does not imply
          common ownership or unrestricted transit.
        </p>
      </div>

      <div className="content-block">
        <h2>Logical layers</h2>
        <div className="grid-2">
          <div className="card">
            <h3>1. Transport</h3>
            <p>
              Packet or stream connectivity using available media: Ethernet, fiber,
              Wi-Fi, point-to-point radio, satellite or existing IP networks.
              Transport-specific mechanisms are outside the core federation protocol.
            </p>
          </div>
          <div className="card">
            <h3>2. Network & Routing</h3>
            <p>
              Addressing and reachability within a domain and, where agreed, between
              domains. Supports IPv4/IPv6, authenticated control-plane announcements,
              import/export policies and prevents route acceptance from granting
              application access.
            </p>
          </div>
          <div className="card">
            <h3>3. Identity & Trust</h3>
            <p>
              Cryptographic keys and signed statements identify users, devices,
              services and domains. Identity is pseudonymous by default. Trust is
              scoped and local — no mandatory global reputation or universal authority.
            </p>
          </div>
          <div className="card">
            <h3>4. Federation</h3>
            <p>
              Domain discovery, peering metadata and exchange of selected route and
              service announcements. Domain descriptions are authenticated, versioned,
              time-bounded and evaluated against local policy before use.
            </p>
          </div>
          <div className="card">
            <h3>5. Resources</h3>
            <p>
              Publish services and resources with explicit access policies.
              Examples: software repositories, documentation libraries, file services,
              messaging. Ownership and replication policy remain with the operator.
            </p>
          </div>
          <div className="card">
            <h3>6. Applications</h3>
            <p>
              Applications use ordinary documented interfaces and may federate
              independently of network routing. Application federation is not inferred
              solely from network-level peering.
            </p>
          </div>
        </div>
      </div>

      <div className="content-block">
        <h2>Trust boundaries</h2>
        <ol>
          <li>User device ↔ local domain</li>
          <li>Service ↔ service within a domain</li>
          <li>Domain ↔ domain control plane</li>
          <li>Domain ↔ domain data plane</li>
          <li>Operator ↔ infrastructure management plane</li>
          <li>Software supply chain ↔ deployed node</li>
        </ol>
        <p>Each boundary requires explicit authentication, authorization and failure handling.</p>
      </div>

      <div className="content-block">
        <h2>Initial prototype boundary</h2>
        <p>
          The first prototype should demonstrate two independently administered
          domains, each with at least two nodes, using two available transport paths
          where practical. It should show domain identity, signed metadata, explicit
          peering, policy-controlled route/service exchange, authenticated access to
          one test service, local continuity during disconnection, and withdrawal of
          stale metadata.
        </p>
      </div>

      <div className="content-block note">
        <h2>Open decisions</h2>
        <ul>
          <li>Domain identifier format and key hierarchy</li>
          <li>Identity recovery and revocation model</li>
          <li>Discovery protocol and trust bootstrap</li>
          <li>Route exchange protocol and address allocation</li>
          <li>Service announcement schema</li>
          <li>Authorization and credential format</li>
          <li>Metadata minimization requirements</li>
          <li>Compatibility and protocol versioning</li>
          <li>Governance decision and appeal procedures</li>
        </ul>
      </div>
    </section>
  )
}
