import { Tag, ServiceIcon } from '../components/UI'


export function Services() {
  return (
    <>
<section className="wrap intro">
  <Tag>Services</Tag>
  <h1>{"What we "}<em>build.</em></h1>
  <p>Start with a single workflow or bring us a whole product. We can design, build and run the software behind it.</p>
</section>
<div className="wrap">
  <section id="service-0" className="split">
    <ServiceIcon path="M3 5h26v22H3zM3 12h26M8 8.5h1m3 0h1M12 12v15" />
    <h2>Web platforms</h2>
    <div>
      <h3>Customer portals, online stores and business dashboards that stay quick as the data grows.</h3>
      <p>We map the tasks customers and staff repeat every day, then design the screens, permissions and APIs around them. For an existing product we can start by fixing one slow or fragile workflow.</p>
      <small>React · TypeScript · Node.js</small>
    </div>
  </section>
  <section id="service-1" className="split">
    <ServiceIcon path="M10 2h12q3 0 3 3v22q0 3-3 3H10q-3 0-3-3V5q0-3 3-3zM13 6h6M15 26h2" />
    <h2>Mobile apps</h2>
    <div>
      <h3>iOS and Android apps with simple onboarding, native device features and a clear release plan.</h3>
      <p>We prototype the main journey on a phone, test it across screen sizes and connection speeds, then prepare store builds. We also connect notifications, location and offline storage where they help.</p>
      <small>Flutter · Dart · Firebase</small>
    </div>
  </section>
  <section id="service-2" className="split">
    <ServiceIcon path="M16 3 29 10v12l-13 7-13-7V10zM3 10l13 7 13-7M16 17v12M9 7l13 7v5" />
    <h2>AI systems</h2>
    <div>
      <h3>Language, image and automation tools built around the decisions your team makes.</h3>
      <p>We begin with examples of real input and an agreed definition of a good result. We compare the model against that baseline, review mistakes and design a path for people to check uncertain outputs.</p>
      <small>Python · PyTorch · Language models</small>
    </div>
  </section>
  <section id="service-3" className="split">
    <ServiceIcon path="M9 25h15a6 6 0 0 0 0-12A9 9 0 0 0 6 15a5 5 0 0 0 3 10z" />
    <h2>Cloud infrastructure</h2>
    <div>
      <h3>Delivery pipelines, databases and monitoring for the systems behind your product.</h3>
      <p>We trace how a change gets from a developer to a user. We set up repeatable builds, deploys, health checks and a recovery plan, and document how to operate them.</p>
      <small>Docker · PostgreSQL · Cloud hosting</small>
    </div>
  </section>
</div>
<section className="wrap block columns">
  <div>
    <Tag>FAQ</Tag>
  </div>
  <div>
    <h2>Common questions</h2>
    <details>
      <summary>Can you work on an existing product?</summary>
      <p>Yes. Share what works, what breaks and which parts need to stay unchanged. We can review the codebase and plan the first change around those constraints.</p>
    </details>
    <details>
      <summary>How much will my project cost?</summary>
      <p>Cost depends on the workflows, integrations and platforms involved. Send us the main goal, your deadline and any budget constraints. We’ll identify what fits in a first release and what can wait.</p>
    </details>
    <details>
      <summary>Can we work together remotely?</summary>
      <p>Yes. We work from Surat, India, and use written updates and demos so teams in different time zones can review progress and give feedback.</p>
    </details>
    <details>
      <summary>What happens after launch?</summary>
      <p>We agree on handover and support before release. This can include deployment notes, monitoring, fixes and a plan for the next set of improvements.</p>
    </details>
  </div>
</section>
    </>
  )
}
