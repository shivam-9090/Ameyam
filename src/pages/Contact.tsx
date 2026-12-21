import { company, supportEmail } from '../config'
import { Arrow, Tag } from '../components/UI'
import type { FormEvent } from 'react'

function validateMessage(event: FormEvent<HTMLTextAreaElement>) {
  const input = event.currentTarget
  input.setCustomValidity(input.value.trim() ? '' : 'Please describe your project.')
}

export function Contact() {
  return (
    <>
<section className="wrap contact">
  <div>
    <Tag>Contact</Tag>
    <h1>{"Let’s "}<em>talk.</em></h1>
    <p>What would you like to build or improve? Tell us where you are today and what you want to change.</p>
    <small>{company}<br />Surat, Gujarat, India</small>
    <div className="contact-email min-w-0">
      <small>Email support</small>
      <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
    </div>
  </div>
  <form suppressHydrationWarning name="project-enquiry" method="POST" action="/thanks/" data-netlify="true" netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" defaultValue="project-enquiry" />
    <label hidden>Leave empty<input name="bot-field" /></label>
    <label>Your name<input name="name" autoComplete="name" maxLength={100} required pattern={".*\\S.*"} /></label>
    <label>Email address<input type="email" name="email" maxLength={254} required autoComplete="email" /></label>
    <label>What do you need?<select name="service" required defaultValue="">
        <option value="">Select a topic</option>
        <option>Aditya</option>
        <option>Product support</option>
        <option>Research partnership</option>
        <option>Web platforms</option>
        <option>Mobile apps</option>
        <option>AI systems</option>
        <option>Cloud infrastructure</option>
        <option>Something else</option>
      </select></label>
    <label>Your message<textarea name="message" rows={5} required maxLength={5000} placeholder="Goals, timelines or anything else we should know" onInput={validateMessage}></textarea></label>
    <p>{"We’ll use these details to respond to your enquiry. "}<a href="/privacy/">Privacy notice</a></p>
    <button type="submit" className="btn primary">{"Send enquiry "}<Arrow /></button>
  </form>
</section>
    </>
  )
}
