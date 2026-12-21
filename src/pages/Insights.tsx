import { Arrow, Tag } from '../components/UI'


export function Insights() {
  return (
    <>
<section className="wrap intro">
  <Tag>Insights</Tag>
  <h1>{"Research "}<em>notes.</em></h1>
  <p>Practical decisions behind the products we build.</p>
</section>
<div className="wrap block">
  <a className="post" href="/insights/script/"><small>Language</small><div>
      <h3>What changes when Hindi is written in English letters?</h3>
      <p>A small test for keeping the shape of a conversation.</p>
    </div><Arrow /></a>
  <a className="post" href="/insights/context/"><small>Evaluation</small><div>
      <h3>Can a model follow a correction?</h3>
      <p>Testing what happens when a single detail changes halfway through a task.</p>
    </div><Arrow /></a>
</div>
    </>
  )
}
