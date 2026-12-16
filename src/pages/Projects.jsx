import { Link, useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CldImage from '../components/CldImage'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Counter from '../components/Counter'
import CtaBand from '../sections/CtaBand'
import { projects, projectTypes, projectStats, projectDisciplines, fmServices, projectNo, projectMeta, typeLabel } from '../data/projects'
import { PATHS } from '../routes/paths'

const tabs = [{ key: 'all', label: 'All projects' }, ...projectTypes.map((t) => ({ key: t.key, label: t.label }))]

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const active = tabs.some((t) => t.key === params.get('type')) ? params.get('type') : 'all'
  const list = active === 'all' ? projects : projects.filter((p) => p.type === active)
  const info = projectTypes.find((t) => t.key === active)

  return (
    <>
      <PageHero
        eyebrow="Project portfolio"
        title="Proven MEPF projects, delivered across the region"
        text="Fifteen installation projects and five facility management contracts across seven Nigerian states, plus twenty-four selected projects from our company profile."
        image="construction"
        crumbs={[['Projects']]}
      />

      {/* stats strip */}
      <section className="relative z-10 -mt-12 pb-4">
        <div className="mx-auto Resizer px-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-charcoal/10 shadow-2xl lg:grid-cols-5">
            {projectStats.map((s) => (
              <div key={s.label} className="bg-white px-6 py-8 text-center last:col-span-2 lg:last:col-span-1">
                <p className="font-display text-4xl font-extrabold text-gold md:text-5xl">
                  <Counter to={s.value} />
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-charcoal/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* project grid */}
      <section className="bg-white py-20">
        <div className="mx-auto Resizer px-6">
          <SectionHeading
            eyebrow="Reference schedule"
            title="Browse our projects"
            text={info ? info.text : 'Installation projects and facility management engagements delivered across Nigeria.'}
          />

          <div className="mb-12 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Project type">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={active === t.key}
                onClick={() => setParams(t.key === 'all' ? {} : { type: t.key })}
                className={`rounded-full px-6 py-2.5 font-display text-sm font-bold transition ${
                  active === t.key ? 'bg-gold text-white shadow-lg shadow-gold/30' : 'bg-gold-50 text-charcoal hover:bg-gold hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 120} from="zoom">
                <Link
                  to={PATHS.project(p.slug)}
                  className="group block h-full overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-charcoal/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative">
                    <CldImage name={`project-${p.slug}`} alt={p.title} w={800} className="h-56" imgClassName="transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-gold px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-wider text-white shadow-lg">
                      {projectNo(p)}
                    </span>
                    <span className="absolute bottom-3 right-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal">
                      {p.type === 'fm' ? 'Facility Mgmt' : p.type === 'selected' ? 'Selected' : 'Installation'}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-display text-xs font-bold uppercase tracking-widest text-gold">
                      {projectMeta(p) || p.sector}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-charcoal">{p.title}</h3>
                    {p.type !== 'selected' && <p className="mt-1 text-sm text-charcoal/60">{p.place}</p>}
                    {p.type === 'selected' && <p className="mt-1 text-sm text-charcoal/60">{p.disciplines}</p>}
                    {p.contract && (
                      <span className="mt-4 inline-block rounded-full bg-gold-50 px-3 py-1 text-xs font-semibold text-gold-700">{p.contract}</span>
                    )}
                    <span className="mt-5 flex items-center gap-2 font-display text-sm font-bold text-charcoal transition-all group-hover:gap-4 group-hover:text-gold">
                      View project <span>→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* capabilities */}
      <section className="bg-gold-50 py-24">
        <div className="mx-auto Resizer px-6">
          <SectionHeading
            eyebrow="Our capabilities"
            title="What we deliver on every project"
            text="End-to-end MEPF manpower supply and installation, from cable pulling and pipe fitting through to commissioning, testing and ongoing facility management. Teams are deployed as labour-only or full installation packages."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projectDisciplines.map((d, i) => (
              <Reveal key={d.title} delay={i * 100}>
                <div className="h-full rounded-3xl bg-white p-7 shadow-md ring-1 ring-charcoal/5">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold font-display text-lg font-extrabold text-white">{i + 1}</span>
                  <h3 className="mt-5 font-display text-xl font-extrabold text-charcoal">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* facility management */}
      <section className="bg-charcoal py-24 text-white">
        <div className="mx-auto Resizer px-6">
          <SectionHeading
            light
            eyebrow="Chapter 2 · Facility management"
            title="Keeping systems running after handover"
            text="Beyond installation, Top-Stea maintains, services and optimises mechanical, electrical, plumbing and fire protection systems across commercial, residential and industrial facilities."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {fmServices.map((d, i) => (
              <Reveal key={d.title} delay={i * 100}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:border-gold hover:bg-white/10">
                  <h3 className="font-display text-lg font-extrabold text-gold-300">{d.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
