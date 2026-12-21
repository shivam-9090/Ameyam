import { useEffect, useRef, useState } from 'react'
import { Arrow, Mark } from './UI'
import { navigation } from '../config'
export function Header({path}: {path: string}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 44)
    update()
    window.addEventListener('scroll', update, {passive: true})
    return () => window.removeEventListener('scroll', update)
  }, [])
  const header = useRef<HTMLElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    header.current?.querySelector<HTMLAnchorElement>('#menu a')?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menu.current?.focus() }
    }
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])
  return <header ref={header} className={[open && 'open', scrolled && 'scrolled'].filter(Boolean).join(' ')}>
    <a className="brand" href="/" aria-label="Ameyam home"><Mark />Ameyam</a>
    <nav id="menu" aria-label="Main">
      {navigation.map(item => <a key={item.href} href={item.href} aria-current={path.startsWith(item.href) ? 'page' : undefined}>{item.name}</a>)}
      <a className="mobile" href="/services/">Services</a>
      <a className="talk" href="/contact/">Work with us <Arrow /></a>
    </nav>
    <button ref={menu} type="button" className="menu mobile" aria-label="Toggle navigation" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(previous => !previous)}><span /><span /></button>
  </header>
}
