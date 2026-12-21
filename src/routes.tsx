import { Home } from './pages/Home'
import { Aditya } from './pages/Aditya'
import { About } from './pages/About'
import { Services } from './pages/Services'
import { Insights } from './pages/Insights'
import { ScriptInsight } from './pages/ScriptInsight'
import { ContextInsight } from './pages/ContextInsight'
import { Contact } from './pages/Contact'
import { Thanks } from './pages/Thanks'
import { Privacy } from './pages/Privacy'
import { NotFound } from './pages/NotFound'

export const routes = [
  { path: "/", component: Home, title: "AI for India’s languages | Ameyam", description: "Meet Aditya, the first flagship project from Ameyam Infotech Private Limited, an AI and software company based in Surat, India." },
  { path: "/aditya/", component: Aditya, title: "Aditya | Ameyam", description: "Discover Aditya, Ameyam’s first AI model for Indian languages." },
  { path: "/about/", component: About, title: "Company | Ameyam", description: "Ameyam is an AI research and software company based in Surat, Gujarat." },
  { path: "/services/", component: Services, title: "Services | Ameyam", description: "Explore web, mobile, AI and cloud engineering services from Ameyam." },
  { path: "/insights/", component: Insights, title: "Insights | Ameyam", description: "Notes on language and how we evaluate AI models." },
  { path: "/insights/script/", component: ScriptInsight, title: "What changes when Hindi is written in English letters? | Ameyam", description: "A small test for keeping the shape of a conversation." },
  { path: "/insights/context/", component: ContextInsight, title: "Can a model follow a correction? | Ameyam", description: "Testing what happens when a single detail changes halfway through a task." },
  { path: "/contact/", component: Contact, title: "Contact | Ameyam", description: "Discuss a web, mobile, AI or cloud project with Ameyam." },
  { path: "/thanks/", component: Thanks, title: "Enquiry sent | Ameyam", description: "Your message was submitted." },
  { path: "/privacy/", component: Privacy, title: "Privacy notice | Ameyam", description: "How Ameyam handles website enquiries." },
  { path: "/404.html", component: NotFound, title: "Page not found | Ameyam", description: "Return to Ameyam." },
] as const
