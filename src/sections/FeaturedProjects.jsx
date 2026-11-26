import { Link } from 'react-router-dom'
import CldImage from '../components/CldImage'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { projects, projectNo } from '../data/projects'
import { PATHS } from '../routes/paths'

// Home-page showcase: one installation project per sector plus the facility management work.
const FEATURED = [
  'ikeja-manufacturing-factory',
  'victoria-island-office-complex',
  'abuja-hotel-development',
  'benin-pharmaceutical-facility',
  'kano-residential-estate-infrastructure',
  'lagos-office-building-fm',
]

export default function FeaturedProjects() {
  const list = FEATURED.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  return (
    <section className="bg-white py-24">
      <div className="mx-auto Resizer px-6">
        <SectionHeading
          eyebrow="Our projects"
          title="Proven on site across Nigeria"
          text="Twenty reference projects across seven states: factories, offices, hotels, estates and ongoing facility management."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 120} from="zoom">
              <Link to={PATHS.project(p.slug)} className="group relative block h-80 overflow-hidden rounded-3xl bg-charcoal shadow-xl">
                <CldImage name={`project-${p.slug}`} alt={p.title} w={900} className="absolute inset-0" imgClassName="transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/30 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-gold px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-wider text-white">{projectNo(p)}</span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="font-display text-xs font-bold uppercase tracking-widest text-gold-300">{p.state} · {p.date}</p>
                  <h3 className="mt-1 font-display text-xl font-extrabold leading-snug">{p.title}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to={PATHS.projects} className="inline-flex items-center gap-3 rounded-full bg-gold px-9 py-4 font-display text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-gold/30 transition hover:-translate-y-1 hover:bg-charcoal">
            View all projects <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
