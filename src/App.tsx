import { useEffect } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { routes } from './routes'
import { startMotion } from './motion'

export function resolveRoute(pathname: string) {
  const path = pathname === '/' || pathname.endsWith('/') || pathname.endsWith('.html') ? pathname : pathname + '/'
  return routes.find(route => route.path === path) ?? routes[routes.length - 1]
}
export function App({path}: {path: string}) {
  const route = resolveRoute(path)
  const Page = route.component
  useEffect(() => startMotion(), [])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header path={route.path} />
    <main id="main"><Page /></main>
    <Footer />
  </>
}
