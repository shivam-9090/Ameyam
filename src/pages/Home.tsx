import { company, supportEmail } from '../config'
import { Arrow, Mark, ButtonLink, Tag, ServiceIcon } from '../components/UI'
import { Study } from '../components/Study'
import { ModelProcess } from '../components/ModelProcess'
import { LanguageExamples } from '../components/LanguageExamples'

const mission = 'Intelligence should feel familiar, wherever you come from and however you express yourself.'

function ReadingProgress() {
  return (
    <div className="reading-progress pointer-events-none" aria-hidden="true"></div>
  )
}

function Hero() {
  return (
    <section className="hero frame relative isolate">
  <div className="sky" aria-hidden="true">
    <img src="/assets/aditya.webp" fetchPriority="high" width={1672} height={941} alt="" />
    <canvas></canvas>
  </div>
  <h1><span>Building AI for</span><span>the way India</span><span>speaks<span className="period">.</span></span></h1>
  <div className="hero-bottom">
    <p>Meet Aditya, our flagship AI model for India’s many languages.</p>
    <div className="controls">
      <button className="pause" aria-label="Pause animation" hidden><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4v12M14 4v12"></path></svg></button>
      <ButtonLink href="#aditya" variant="down">Explore Aditya</ButtonLink>
    </div>
  </div>
</section>
  )
}

function AdityaIntro() {
  return (
    <section id="aditya" className="wrap block columns">
  <div>
    <Tag>Our first project</Tag>
  </div>
  <div className="reveal">
    <h2>{"Aditya starts with a simple idea. "}<em>You shouldn’t have to switch to English to use AI.</em></h2>
    <p>At Ameyam, we’re building a multilingual AI model in Surat, India. Our first project brings together the languages people speak at home, the scripts they type in and the technical words they use at work.</p>
    <ButtonLink href="/aditya/">Discover Aditya</ButtonLink>
  </div>
</section>
  )
}

function Mission() {
  return (
    <section className="manifesto wrap" aria-labelledby="mission-title">
  <div className="manifesto-inner">
    <Tag>Our mission</Tag>
    <h2 id="mission-title" className="scroll-words text-pretty">{mission.split(" ").map((word, index) => <span key={index}>{word}{" "}</span>)}</h2>
    <p>We want the language of everyday life to be a natural part of the technology people use to learn, work and create.</p>
  </div>
</section>
  )
}

function StudyReveal() {
  return (
    <div className="photo-reveal overflow-hidden">
  <Study />
</div>
  )
}

function ResearchFocus() {
  return (
    <section className="wrap block research-focus" id="research">
  <div className="section-lead reveal grid">
    <Tag>Research direction</Tag>
    <h2>From language models<br />to useful intelligence.</h2>
    <p>Aditya is the beginning of a longer research and engineering journey. Our focus is on the foundations that make AI useful in everyday life.</p>
  </div>
  <div className="research-grid grid">
    <article className="research-card reveal min-w-0">
      <div className="research-art language-art" aria-hidden="true">
        <span>અ</span>
        <span>अ</span>
        <span>A</span>
      </div>
      <div>
        <h3>Multilingual foundations</h3>
        <p>Improve the quality of Indian-language text, reasoning and mixed-script conversations through data, training and evaluation.</p>
      </div>
    </article>
    <article className="research-card reveal min-w-0">
      <div className="research-art voice-art" aria-hidden="true">{Array.from({length: 25}, (_, i) => <i key={i} />)}</div>
      <div>
        <h3>Natural speech</h3>
        <p>Explore speech recognition and generation that respect regional accents, pronunciation and the rhythms of real conversation.</p>
      </div>
    </article>
    <article className="research-card reveal min-w-0">
      <div className="research-art system-art" aria-hidden="true">
        <div>
          <i></i>
          <i></i>
          <i></i>
        </div>
        <span>→</span>
        <div>
          <i></i>
          <i></i>
          <i></i>
        </div>
      </div>
      <div>
        <h3>AI systems</h3>
        <p>Investigate how models can use tools, maintain context and support practical workflows with dependable evaluation.</p>
      </div>
    </article>
  </div>
  <div className="section-end">
    <p>These are areas of ongoing research and development. Availability varies by capability.</p>
    <ButtonLink href="/aditya/">Explore Aditya</ButtonLink>
  </div>
</section>
  )
}

function Engineering() {
  return (
    <section className="frame engineering">
  <div className="engineering-head reveal min-w-0">
    <Tag>Engineering</Tag>
    <h2>We build the software<br />around the intelligence.</h2>
    <p>From an idea to a working product, we bring together AI research, application development and the infrastructure that supports them.</p>
  </div>
  <div className="engineering-list">
    <a className="engineering-row reveal min-w-0" href="/services/#service-0"><ServiceIcon path="M3 5h26v22H3zM3 12h26M8 8.5h1m3 0h1M12 12v15" /><div>
        <h3>Web platforms</h3>
        <p>Customer portals, online stores and business dashboards that stay quick as the data grows.</p>
      </div><Arrow /></a>
    <a className="engineering-row reveal min-w-0" href="/services/#service-1"><ServiceIcon path="M10 2h12q3 0 3 3v22q0 3-3 3H10q-3 0-3-3V5q0-3 3-3zM13 6h6M15 26h2" /><div>
        <h3>Mobile apps</h3>
        <p>iOS and Android apps with simple onboarding, native device features and a clear release plan.</p>
      </div><Arrow /></a>
    <a className="engineering-row reveal min-w-0" href="/services/#service-2"><ServiceIcon path="M16 3 29 10v12l-13 7-13-7V10zM3 10l13 7 13-7M16 17v12M9 7l13 7v5" /><div>
        <h3>AI systems</h3>
        <p>Language, image and automation tools built around the decisions your team makes.</p>
      </div><Arrow /></a>
    <a className="engineering-row reveal min-w-0" href="/services/#service-3"><ServiceIcon path="M9 25h15a6 6 0 0 0 0-12A9 9 0 0 0 6 15a5 5 0 0 0 3 10z" /><div>
        <h3>Cloud infrastructure</h3>
        <p>Delivery pipelines, databases and monitoring for the systems behind your product.</p>
      </div><Arrow /></a>
  </div>
  <ButtonLink href="/services/" variant="ghost">Explore our services</ButtonLink>
</section>
  )
}

function ResearchNotes() {
  return (
    <section className="wrap block notes">
  <div className="heading">
    <Tag>Insights</Tag>
    <h2>Research notes</h2>
    <ButtonLink href="/insights/">All insights</ButtonLink>
  </div>
  <div className="posts">
    <a className="post reveal" href="/insights/script/"><small>01 / Language</small><div>
        <h3>What changes when Hindi is written in English letters?</h3>
        <p>A small test for keeping the shape of a conversation.</p>
      </div><Arrow /></a>
    <a className="post reveal" href="/insights/context/"><small>02 / Evaluation</small><div>
        <h3>Can a model follow a correction?</h3>
        <p>Testing what happens when a single detail changes halfway through a task.</p>
      </div><Arrow /></a>
  </div>
</section>
  )
}

function CompanyIntro() {
  return (
    <section className="wrap block columns company">
  <div>
    <Tag>Company</Tag>
  </div>
  <div className="reveal">
    <h2>{"From Surat, "}<em>for India.</em></h2>
    <p>{company} is an AI and software company. We work on the model, the applications people use to talk to it and the infrastructure that connects the two.</p>
    <ButtonLink href="/about/">Our company</ButtonLink>
  </div>
</section>
  )
}

function Principles() {
  return (
    <section className="wrap block principles">
  <div className="section-lead reveal grid">
    <Tag>How we work</Tag>
    <h2>Good technology starts<br />with good questions.</h2>
  </div>
  <div className="principle-grid grid">
    <div className="reveal">
      <h3>Listen first</h3>
      <p>Understand the people, languages and workflows a product needs to serve.</p>
    </div>
    <div className="reveal">
      <h3>Build with care</h3>
      <p>Make thoughtful decisions about accessibility, privacy and the details people rely on.</p>
    </div>
    <div className="reveal">
      <h3>Measure and improve</h3>
      <p>Test what we build, learn from its failures and improve it over time.</p>
    </div>
  </div>
</section>
  )
}

function HomeFAQ() {
  return (
    <section className="wrap block columns home-faq">
  <div>
    <Tag>Questions</Tag>
  </div>
  <div>
    <h2>Get to know us.</h2>
    <details>
      <summary>What is Ameyam’s first project?</summary>
      <p>{"Aditya, our flagship multilingual AI model for India. Explore its "}<a href="/aditya/">project page</a>{" to learn more."}</p>
    </details>
    <details>
      <summary>Where is Ameyam based?</summary>
      <p>We are based in Surat, Gujarat, India.</p>
    </details>
    <details>
      <summary>Can we work together on AI or software?</summary>
      <p>{"Yes. Tell us about your requirements using the "}<a href="/contact/">contact form</a>{" or email us directly."}</p>
    </details>
    <details>
      <summary>How do I contact support?</summary>
      <p>{"Write to "}<a href={`mailto:${supportEmail}`}>{supportEmail}</a>{" with your question. Please avoid including passwords or sensitive account information."}</p>
    </details>
  </div>
</section>
  )
}

function SupportPanel() {
  return (
    <section className="frame support-panel relative isolate">
  <div className="reveal">
    <Tag>Contact & support</Tag>
    <h2>We’re here to help.</h2>
    <p>For product questions, business enquiries or research collaboration, get in touch with our team.</p>
    <a className="support-mail" href={`mailto:${supportEmail}`}>{supportEmail}{" "}<Arrow /></a>
    <div className="actions flex flex-wrap">
      <ButtonLink href="/contact/">Contact us</ButtonLink>
    </div>
  </div>
  <div className="support-mark" aria-hidden="true">
    <Mark />
  </div>
</section>
  )
}

export function Home() {
  return <>
    <ReadingProgress />
    <Hero />
    <AdityaIntro />
    <Mission />
    <StudyReveal />
    <ModelProcess />
    <LanguageExamples />
    <ResearchFocus />
    <Engineering />
    <ResearchNotes />
    <CompanyIntro />
    <Principles />
    <HomeFAQ />
    <SupportPanel />
  </>
}
