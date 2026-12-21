import type { ReactNode } from 'react'

export function Arrow() {
  return <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7" /></svg>
}
export function Mark() {
  return <svg className="mark" viewBox="0 0 48 44" aria-hidden="true"><path d="M0 41 19 3h10L10 41zm15 0 16.5-33 5 10L25 41zm15 0 9-18 9 18Z" /></svg>
}
export function ServiceIcon({path}: {path: string}) {
  return <svg viewBox="0 0 32 32" className="icon" aria-hidden="true"><path d={path} /></svg>
}
export function Tag({children}: {children: ReactNode}) {
  return <div className="tag flex items-center">{children}</div>
}
export function ButtonLink({href, children, variant = ''}: {href: string; children: ReactNode; variant?: string}) {
  return <a href={href} className={`btn ${variant}`}><span>{children}</span><i><Arrow /></i></a>
}
