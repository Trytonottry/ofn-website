export default function Vision() {
  return (
    <section className="container page">
      <span className="badge">Vision</span>
      <h1 className="page-title">OFN Vision</h1>
      <p className="page-lead">
        Making it practical for independent communities, organizations and
        individuals to create and operate interoperable network domains and to
        selectively connect those domains.
      </p>

      <div className="content-block">
        <h2>Purpose</h2>
        <p>
          The project treats network infrastructure as an ecosystem of autonomous
          participants rather than a single service operated by one provider or
          governed by one mandatory control plane.
        </p>
      </div>

      <div className="content-block">
        <h2>Problem statement</h2>
        <p>
          Many useful information services depend on a small number of
          infrastructure providers, naming systems, platforms and network paths.
          This concentration creates operational dependencies and can make local
          services unavailable when external connectivity or centralized services
          fail.
        </p>
        <p>OFN explores an alternative architecture in which:</p>
        <ul>
          <li>independent domains can operate useful local services;</li>
          <li>domains can establish explicit, selective interconnection;</li>
          <li>users can carry cryptographic identities between compatible services;</li>
          <li>no global identity provider or directory is mandatory;</li>
          <li>multiple physical and logical transports can be used;</li>
          <li>communities retain control over their own resources and policies.</li>
        </ul>
      </div>

      <div className="content-block">
        <h2>Desired properties</h2>
        <div className="grid-2">
          {[
            { title: 'Autonomy', text: 'Each domain controls its own infrastructure and policies.' },
            { title: 'Federation', text: 'Domains can selectively exchange reachability and services.' },
            { title: 'Pseudonymous identity', text: 'Users and services authenticate cryptographically without a mandatory real-world identity registry.' },
            { title: 'Community governance', text: 'Shared standards evolve through transparent, documented processes.' },
            { title: 'Hybrid connectivity', text: 'Deployments can combine private physical infrastructure and existing network transports.' },
            { title: 'Local continuity', text: 'Local services remain useful when external links fail.' },
            { title: 'Interoperability', text: 'Independent implementations can communicate using published specifications.' },
            { title: 'Operational sustainability', text: 'Deployments should be maintainable by real communities with finite resources.' },
          ].map((item) => (
            <div key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="content-block">
        <h2>Success criteria</h2>
        <p>
          The first meaningful success is not global scale. It is a small,
          reproducible deployment in which two independently administered domains can:
        </p>
        <ul>
          <li>establish connectivity over more than one transport;</li>
          <li>authenticate domain and service announcements;</li>
          <li>apply independent peering and access policies;</li>
          <li>exchange access to explicitly published resources;</li>
          <li>continue local operation during inter-domain disconnection;</li>
          <li>be implemented and operated without a mandatory central service.</li>
        </ul>
      </div>

      <div className="content-block note">
        <h2>Boundaries</h2>
        <p>
          OFN cannot remove dependence on physical infrastructure, spectrum
          regulation, power, equipment vendors or applicable law. It cannot
          guarantee anonymity or prevent all forms of traffic analysis. A
          distributed design reduces single points of failure, but does not
          eliminate coercion, compromise, outages or governance disputes.
        </p>
      </div>
    </section>
  )
}
