import { ButtonLink, Tag } from '../components/UI'


export function ContextInsight() {
  return (
    <>
<section className="wrap intro">
  <Tag>Evaluation</Tag>
  <h1>Can a model follow a correction?</h1>
  <p>Testing what happens when a single detail changes halfway through a task.</p>
</section>
<article>
  <h2>Start with a small task</h2>
  <p>Ask for a message to a supplier about twelve boxes to be delivered on Friday. Give a destination and ask for the message in Gujarati. This creates four things to check in the answer.</p>
  <h2>Change one detail</h2>
  <p>Follow up with “Actually, make that fourteen.” The model needs to update the number while keeping the delivery day, address and language. A fluent reply that still orders twelve boxes is a failed test.</p>
  <h2>Check what stayed the same</h2>
  <p>Run the exchange with different quantities and dates. Record which facts changed, which disappeared and whether the response stayed in the requested language. Keeping these checks separate helps us see what a single overall score would hide.</p>
  <ButtonLink href="/insights/" variant="text">More insights</ButtonLink>
</article>
    </>
  )
}
