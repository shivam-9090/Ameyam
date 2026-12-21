import { Arrow, Mark, ButtonLink } from './UI'
import { company, supportEmail, navigation, adityaLab, adityaChat } from '../config'
export function Footer() {
  return <footer className="frame">
    <div className="footer-top grid">
      <div><h2>Let’s build something together.</h2><ButtonLink href="/contact/" variant="ghost">Work with us</ButtonLink></div>
      <nav aria-label="Footer"><small>Navigate</small>{navigation.map(item => <a key={item.href} href={item.href}>{item.name}</a>)}<a href="/services/">Services</a></nav>
      <nav aria-label="Connect"><small>Connect</small><a href="/contact/">Get in touch</a><a className="footer-email" href={`mailto:${supportEmail}`}>{supportEmail}</a><a href={adityaLab}>Aditya Lab ↗</a><a href={adityaChat}>Chat with Aditya ↗</a></nav>
      <a className="up" href="#top" aria-label="Back to top"><Arrow /></a>
    </div>
    <a className="signature" href="/" aria-label="Ameyam home"><Mark /><span>Ameyam</span></a>
    <div className="legal"><span>© {new Date().getFullYear()} {company}</span><span>Surat, India</span><a href="/privacy/">Privacy</a></div>
  </footer>
}
