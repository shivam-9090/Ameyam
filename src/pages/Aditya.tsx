import { ButtonLink, Tag } from '../components/UI'
import { ModelProcess } from '../components/ModelProcess'
import { LanguageExamples } from '../components/LanguageExamples'


export function Aditya() {
  return (
    <>
<section className="wrap intro">
  <Tag>Flagship model</Tag>
  <h1>Aditya</h1>
  <p>Ask a question in Hindi, write a draft in Gujarati or work through an idea in Hinglish. Aditya is our first project at Ameyam.</p>
</section>
<div className="wrap actions flex flex-wrap">
  <ButtonLink href="https://chat.adityalab.in/">Chat with Aditya</ButtonLink>
  <ButtonLink href="https://adityalab.in/" variant="quiet">Visit Aditya Lab</ButtonLink>
</div>
<div className="frame sun">
  <img src="/assets/aditya.webp" alt="A sun formed from fine streams of light" />
</div>
<section className="wrap block columns">
  <div>
    <Tag>Our approach</Tag>
  </div>
  <div className="reveal">
    <h2>Language is part of the task.</h2>
    <p>Imagine drafting a Gujarati notice from English meeting notes. The names, numbers and dates need to stay the same. The phrasing needs to sound at home on a neighbourhood noticeboard. We use tasks like this to guide how we develop Aditya.</p>
  </div>
</section>
<LanguageExamples />
<ModelProcess />
<section className="wrap block columns">
  <div>
    <Tag>Developers</Tag>
  </div>
  <div>
    <h2>Build with Aditya.</h2>
    <p>Explore the model documentation and developer platform for your own application.</p>
    <div className="actions flex flex-wrap">
      <ButtonLink href="https://docs.adityalab.in/">Documentation</ButtonLink>
      <ButtonLink href="https://platform.adityalab.in/" variant="quiet">Platform</ButtonLink>
    </div>
  </div>
</section>
    </>
  )
}
