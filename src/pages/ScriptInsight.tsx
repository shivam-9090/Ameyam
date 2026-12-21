import { ButtonLink, Tag } from '../components/UI'


export function ScriptInsight() {
  return (
    <>
<section className="wrap intro">
  <Tag>Language</Tag>
  <h1>What changes when Hindi is written in English letters?</h1>
  <p>A small test for keeping the shape of a conversation.</p>
</section>
<article>
  <h2>One question, two keyboards</h2>
  <p>Consider “कल की मीटिंग कितने बजे है?” and “Kal ki meeting kitne baje hai?” Someone asking either question wants a time. They may have a different keyboard open or simply prefer one script. The second message is still a Hindi question.</p>
  <h2>The answer has two jobs</h2>
  <p>Imagine the conversation mentions a meeting at 10 in the morning. “Kal subah 10 baje” gets the time right and keeps the script the person chose. “कल सुबह 10 बजे” gives the same fact but changes how the reader has to read it. Without the meeting details, a good response would ask which meeting they mean.</p>
  <h2>Test the next turn</h2>
  <p>Repeat the question in both scripts. Then add “Uska reminder likh do” and see if the model carries the time into the reminder. Mark factual accuracy, language and script separately. That makes it easier to tell which part of the conversation needs work.</p>
  <ButtonLink href="/insights/" variant="text">More insights</ButtonLink>
</article>
    </>
  )
}
