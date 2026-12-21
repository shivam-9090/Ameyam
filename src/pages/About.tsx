import { company } from '../config'
import { ButtonLink, Tag } from '../components/UI'
import { Study } from '../components/Study'


export function About() {
  return (
    <>
<section className="wrap intro">
  <Tag>Company</Tag>
  <h1>We are Ameyam.</h1>
  <p>{company} is based in Surat, Gujarat. We build AI models and the software people use to work with them.</p>
</section>
<Study />
<section className="wrap block columns">
  <div>
    <Tag>Our beginning</Tag>
  </div>
  <div className="reveal">
    <h2>Our first project is Aditya.</h2>
    <p>In Surat, a conversation might move from Gujarati to Hindi to English in a few sentences. We started Ameyam’s first project with a question. Could a language model follow those changes as naturally as the people in the conversation?</p>
    <ButtonLink href="/aditya/">Meet Aditya</ButtonLink>
  </div>
</section>
<section className="wrap block columns company">
  <div>
    <Tag>Engineering</Tag>
  </div>
  <div>
    <h2>Beyond the model</h2>
    <p>We design web and mobile applications, integrate AI into existing workflows and build cloud infrastructure for the products we work on.</p>
    <ButtonLink href="/services/">Our services</ButtonLink>
  </div>
</section>
    </>
  )
}
