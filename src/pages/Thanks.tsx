import { ButtonLink, Tag } from '../components/UI'


export function Thanks() {
  return (
    <>
<section className="wrap intro">
  <Tag>Contact</Tag>
  <h1>{"Thank "}<em>you.</em></h1>
  <p>Your enquiry has been sent. We’ll reply to the email address you provided.</p>
</section>
<div className="wrap block">
  <ButtonLink href="/">Back home</ButtonLink>
</div>
    </>
  )
}
