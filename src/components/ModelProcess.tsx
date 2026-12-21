import { Tag } from './UI'


export function ModelProcess() {
  return (
    <>
<section className="method wrap">
  <div className="pinned">
    <Tag>Inside the model</Tag>
    <div className="dial" aria-hidden="true">
      <svg viewBox="-100 -100 200 200">{Array.from({length: 144}, (_, i) => <path key={i} transform={`rotate(${i * 2.5})`} d={`M0 -96V-${i % 6 ? 88 : 80}`} />)}</svg>
      <div className="glyph current">
        <span>અ</span>
        <strong>अ</strong>
        <span>A</span>
      </div>
      <div className="glyph ">
        <span>“</span>
        <strong>…</strong>
        <span>”</span>
      </div>
      <div className="glyph ">
        <span>+</span>
        <strong>=</strong>
        <span>✓</span>
      </div>
    </div>
  </div>
  <div className="steps">
    <section className="step reveal">
      <small>01 / Language</small>
      <h2>Keep the user’s script.</h2>
      <p>A message can start in Gujarati and end with an English technical term. Aditya is designed to keep that mix when it helps the reader.</p>
    </section>
    <section className="step reveal">
      <small>02 / Context</small>
      <h2>Follow the conversation.</h2>
      <p>A short follow-up like “make it more formal” only makes sense in context. We test whether Aditya keeps the facts intact when the wording changes.</p>
    </section>
    <section className="step reveal">
      <small>03 / Evaluation</small>
      <h2>Look at the details.</h2>
      <p>A natural-sounding answer can still get a date or a name wrong. We check meaning, accuracy and language choice separately to see where the model needs work.</p>
    </section>
  </div>
</section>
    </>
  )
}
