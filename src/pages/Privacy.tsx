import { ButtonLink, Tag } from '../components/UI'


export function Privacy() {
  return (
    <>
<section className="wrap intro">
  <Tag>Ameyam</Tag>
  <h1>{"Privacy "}<em>notice.</em></h1>
  <p>This notice covers the Ameyam website and its project enquiry form.</p>
</section>
<article>
  <h2>Project enquiries</h2>
  <p>When you send an enquiry we receive your name, email address, selected service and message. We use them to review your request, follow up and discuss the project. Please leave out passwords, payment details and private client data.</p>
  <h2>Hosting</h2>
  <p>Netlify hosts this website and processes and stores form submissions. Its systems may log technical information such as your IP address and the page requested. We don’t add advertising trackers to this site. External websites linked from these pages have their own privacy practices.</p>
  <h2>Your information</h2>
  <p>Use the contact form and select “Something else” to request a copy, correction or deletion of an enquiry. Include the email address used for the original message.</p>
  <ButtonLink href="/contact/" variant="text">Contact us</ButtonLink>
</article>
    </>
  )
}
