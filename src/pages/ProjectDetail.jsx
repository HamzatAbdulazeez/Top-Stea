import { Link, Navigate, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CldImage from '../components/CldImage'
import CheckList from '../components/CheckList'
import Gallery from '../components/Gallery'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../sections/CtaBand'
import { projects, projectNo, projectMeta, typeLabel as typeOf } from '../data/projects'
import { PROJECT_GALLERY } from '../data/images'
import { PATHS } from '../routes/paths'

export default function ProjectDetail() {
  const { slug } = useParams()
  const idx = projects.findIndex((p) => p.slug === slug)
  if (idx === -1) return <Navigate to={PATHS.projects} replace />

  const p = projects[idx]
  const group = projects.filter((x) => x.type === p.type)
  const gi = group.findIndex((x) => x.slug === p.slug)
  const prev = group[(gi - 1 + group.length) % group.length]
  const next = group[(gi + 1) % group.length]
  const typeLabel = typeOf(p)
  const gallery = PROJECT_GALLERY[p.slug] || []

  const facts = (
    p.type === 'selected'
      ? [['Location', p.place], ['Sector', p.sector], ['Scope', p.disciplines]]
      : [
          ['Location', p.place],
          ['Date', p.date],
          ['Sector', p.sector],
          [p.type === 'fm' ? 'Engagement' : 'Contract type', p.contract || 'Multi-discipline MEPF'],
        ]
  ).filter(([, v]) => v)

  return (
    <>
      <PageHero
        eyebrow={p.type === 'selected' ? `Selected project · ${p.sector}` : `${projectNo(p)} · ${typeLabel}`}
        title={p.title}
        text={projectMeta(p) || p.sector}
        image={`project-${p.slug}`}
        crumbs={[['Projects', PATHS.projects], [p.type === 'selected' ? p.title : projectNo(p)]]}
      />

      {/* fact bar */}
      <section className="relative z-10 -mt-10">
        <div className="mx-auto Resizer px-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-charcoal/10 shadow-2xl lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-white px-6 py-6">
                <p className="font-display text-[11px] font-bold uppercase tracking-widest text-gold">{k}</p>
                <p className="mt-1.5 font-semibold leading-snug text-charcoal">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* overview + services */}
      <section className="bg-white py-20">
        <div className="mx-auto grid Resizer gap-12 px-6 lg:grid-cols-5">
          <Reveal from="left" className="lg:col-span-3">
            <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-gold">
              {p.services ? 'Project overview' : 'Scope summary'}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-charcoal md:text-4xl">What Top-Stea delivered</h2>
            <span className="mt-4 block h-1 w-20 rounded bg-gold" />
            <p className="mt-6 text-lg leading-relaxed text-charcoal/75">{p.overview}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {(p.state || p.place) && <span className="rounded-full bg-gold-50 px-4 py-1.5 text-sm font-semibold text-gold-700">{p.state || p.place}</span>}
              <span className="rounded-full bg-gold-50 px-4 py-1.5 text-sm font-semibold text-gold-700">{typeLabel}</span>
              <span className="rounded-full bg-gold-50 px-4 py-1.5 text-sm font-semibold text-gold-700">{p.sector}</span>
            </div>
          </Reveal>

          <Reveal from="right" className="lg:col-span-2">
            {p.services ? (
              <div className="rounded-3xl bg-gold-50 p-8 ring-1 ring-gold/20">
                <h3 className="mb-5 font-display text-xl font-extrabold text-charcoal">{p.type === 'fm' ? 'Services delivered' : 'Services provided'}</h3>
                <CheckList items={p.services} />
              </div>
            ) : (
              <CldImage name={`project-${p.slug}`} alt={p.title} w={1000} className="aspect-[4/5] rounded-3xl shadow-xl" />
            )}
          </Reveal>
        </div>
      </section>

      {/* discipline breakdown */}
      {p.groups && (
        <section className="bg-gold-50 py-20">
          <div className="mx-auto Resizer px-6">
            <SectionHeading eyebrow="Scope breakdown" title="How the work was delivered" />
            <div className="grid gap-6 sm:grid-cols-2">
              {p.groups.map((g, i) => (
                <Reveal key={g.title} delay={i * 100} from="zoom">
                  <div className="h-full rounded-3xl bg-white p-8 shadow-md ring-1 ring-charcoal/5">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-gold font-display font-extrabold text-white">{i + 1}</span>
                    <h3 className="mt-5 font-display text-xl font-extrabold text-charcoal">{g.title}</h3>
                    <p className="mt-2 leading-relaxed text-charcoal/70">{g.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* photos */}
      {gallery.length > 0 && (
        <section className="bg-white py-20">
          <div className="mx-auto Resizer px-6">
            <SectionHeading eyebrow="On site" title="Project gallery" />
            <Gallery images={gallery} alt={p.title} />
          </div>
        </section>
      )}

      {/* previous / next */}
      <section className="bg-white pb-20 pt-4">
        <div className="mx-auto grid Resizer gap-5 px-6 sm:grid-cols-2">
          {[
            ['← Previous project', prev],
            ['Next project →', next],
          ].map(([label, t]) => (
            <Link
              key={label}
              to={PATHS.project(t.slug)}
              className="group flex items-center gap-4 rounded-2xl bg-charcoal p-4 text-white transition hover:-translate-y-1 hover:bg-gold"
            >
              <CldImage name={`project-${t.slug}`} w={300} className="h-20 w-24 shrink-0 rounded-xl" />
              <span>
                <span className="block font-display text-[11px] font-bold uppercase tracking-widest text-gold-300 group-hover:text-white">{label}</span>
                <span className="mt-1 block font-display font-bold leading-snug">{t.title}</span>
                <span className="text-xs text-white/60 group-hover:text-white/80">{projectMeta(t)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
