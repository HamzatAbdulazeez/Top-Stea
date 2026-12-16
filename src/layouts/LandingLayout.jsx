import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'
import WhatsAppButton from '../components/WhatsAppButton'
import { services, maintenanceServices } from '../data/site'
import { projects } from '../data/projects'

const BRAND = 'TOP-STEA'
const STATIC_TITLES = {
  '/': 'TOP-STEA | MEPF beyond expectations',
  '/about': 'About Us',
  '/services': 'Services',
  '/services/construction': 'MEP Installation Services',
  '/services/maintenance': 'Maintenance Services',
  '/projects': 'Projects',
  '/methodology': 'Methodology',
  '/engagement': 'Engagement Models',
  '/quality-hse': 'QA/QC & HSE',
  '/contact': 'Contact Us',
}

function titleFor(path) {
  if (STATIC_TITLES[path]) return STATIC_TITLES[path]
  const slug = path.split('/').pop()
  if (path.startsWith('/services/construction/')) return services.find((s) => s.slug === slug)?.title
  if (path.startsWith('/services/maintenance/')) return maintenanceServices.find((s) => s.slug === slug)?.title
  if (path.startsWith('/projects/')) return projects.find((p) => p.slug === slug)?.title
  return 'Page not found'
}

function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const t = titleFor(pathname.replace(/\/$/, '') || '/')
    document.title = pathname === '/' ? STATIC_TITLES['/'] : `${t} | ${BRAND}`
  }, [pathname])
  return null
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Loader() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <span className="h-12 w-12 animate-spin rounded-full border-4 border-gold-100 border-t-gold" />
    </div>
  )
}

export default function LandingLayout() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollToTop />
      <PageTitle />
      <Header />
      <main id="main">
        <Suspense fallback={<Loader />}>
          {/* keyed by path so every page change replays the entrance animation */}
          <div key={pathname} className="animate-pageIn">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </>
  )
}
