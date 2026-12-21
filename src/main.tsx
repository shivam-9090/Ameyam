import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, resolveRoute } from './App'
import './styles.css'
const root = document.getElementById('root')!
const path = resolveRoute(location.pathname).path
document.body.className = path === '/' ? 'home' : 'inner'
document.body.id = 'top'
if (root.hasChildNodes()) hydrateRoot(root, <App path={path} />)
else createRoot(root).render(<App path={path} />)
