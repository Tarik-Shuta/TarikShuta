// WebStorm does not see ids set in JSX.
// noinspection HtmlUnknownAnchorTarget

import { useEffect, useRef, useState } from 'react'
import { contactLinks, email, projects, type Media, type Project } from './content'

const skills = [
  { area: 'Interfaces', tools: 'React, Vue, TypeScript, Tailwind CSS' },
  { area: 'Servers', tools: 'Node.js, Express, REST APIs' },
  { area: 'Data', tools: 'PostgreSQL, Prisma, TypeORM' },
  { area: 'Systems', tools: 'Rust, Tokio' },
  { area: 'Testing', tools: 'Playwright, Vitest, React Testing Library' },
  { area: '3D', tools: 'Three.js, React Three Fiber, Blender' },
]

/** The section crossing a line two thirds down the screen. It sets the page colours and the current nav link. */
function useCurrentSection() {
  const [current, setCurrent] = useState('top')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting)
        if (entry) setCurrent(entry.target.id)
      },
      { rootMargin: '-65% 0px -35% 0px' },
    )
    document.querySelectorAll('main > section').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.dataset.world = current
  }, [current])

  return current
}

function Clip({ media }: { media: Media }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const pausedByVisitor = useRef(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.current?.pause()
        // Browsers may refuse autoplay (data saver); the button still works.
        else if (!pausedByVisitor.current) video.current?.play().catch(() => {})
      },
      { threshold: 0.3 },
    )
    observer.observe(video.current!)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    pausedByVisitor.current = playing
    if (playing) video.current?.pause()
    else video.current?.play().catch(() => {})
  }

  return (
    <>
      <video
        ref={video}
        src={media.video}
        poster={media.src}
        width={media.width}
        height={media.height}
        aria-label={media.alt}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-auto w-full"
      />
      <button
        type="button"
        onClick={toggle}
        className="button absolute right-4 bottom-4 bg-[#14301f] text-white sm:right-6 sm:bottom-6"
      >
        {playing ? 'Pause clip' : 'Play clip'}
      </button>
    </>
  )
}

function Picture({ media, className = '' }: { media: Media; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${media.phone ? 'rounded-4xl' : 'rounded-xl'} ${className}`}>
      {media.video ? (
        <Clip media={media} />
      ) : (
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading="lazy"
          className="h-auto w-full"
        />
      )}
    </div>
  )
}

function ProjectSection({ project }: { project: Project }) {
  const { id, name, summary, description, details, stack, links, note, lead, media } = project

  const facts = (
    <dl className={`grid gap-7 ${media.length ? '' : 'sm:grid-cols-2'}`}>
      {details.map((detail) => (
        <div key={detail.title}>
          <dt className="text-lg font-bold">{detail.title}</dt>
          <dd className="mt-1 max-w-[52ch] leading-relaxed">{detail.text}</dd>
        </div>
      ))}
      <div>
        <dt className="text-lg font-bold">Built with</dt>
        <dd className="mt-1 max-w-[52ch] leading-relaxed">{stack}</dd>
      </div>
    </dl>
  )

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="gutter pt-28 pb-32 sm:pt-40 sm:pb-52">
      <h2 id={`${id}-title`} className="display title-slide text-[clamp(2.6rem,9.2vw,9.5rem)]">
        {name}
      </h2>
      <p className="mt-5 max-w-[34ch] text-xl leading-snug text-pretty sm:text-3xl">{summary}</p>

      {lead && <Picture media={lead} className="grow-in mt-12 sm:mt-16" />}

      <div className="mt-12 grid gap-14 sm:mt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="max-w-[52ch] text-lg leading-relaxed">{description}</p>
          {links.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-3">
              {links.map((link, i) => (
                <li key={link.href}>
                  <a href={link.href} className={`button ${i === 0 ? 'button-solid' : 'button-outline'}`}>
                    {link.label}
                    <span className="sr-only"> of {name}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          {note && <p className="mt-5 max-w-[52ch] leading-relaxed">{note}</p>}
          {media.length > 0 && <div className="mt-12 lg:sticky lg:top-28">{facts}</div>}
        </div>

        {media.length > 0 ? (
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-8 lg:col-span-7">
            {media.map((item) => (
              <Picture key={item.src} media={item} className={item.phone ? 'phone' : 'grow-in col-span-2'} />
            ))}
          </div>
        ) : (
          <div className="lg:col-span-7">{facts}</div>
        )}
      </div>
    </section>
  )
}

function App() {
  const current = useCurrentSection()

  return (
    <>
      <a href="#main" className="skip-link button button-solid">
        Skip to content
      </a>

      <header className="site-header gutter sticky top-0 z-10 flex items-center justify-between">
        <a href="#top" className="nav-link font-bold">
          Tarik Šuta
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-5 sm:gap-7">
            {projects.map((project) => (
              <li key={project.id} className="hidden lg:block">
                <a href={`#${project.id}`} className="nav-link" aria-current={current === project.id || undefined}>
                  {project.name}
                </a>
              </li>
            ))}
            <li>
              <a href="#about" className="nav-link" aria-current={current === 'about' || undefined}>
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link" aria-current={current === 'contact' || undefined}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="top" aria-labelledby="name" className="hero gutter">
          <div>
            <h1 id="name" className="display hero-name">
              Tarik Šuta
            </h1>
            <p className="mt-5 max-w-[58ch] text-xl leading-snug text-pretty sm:mt-7 sm:text-2xl">
              I build web apps, from the database to the button you press.<br/>
              I study software engineering at the
              International University of Sarajevo.
            </p>
          </div>

          <nav aria-label="Projects" className="mt-10 sm:mt-12">
            <ul className="panels">
              {projects.map((project) => (
                <li key={project.id}>
                  <a href={`#${project.id}`} className="panel" data-panel={project.id}>
                    <span className="text-lg leading-tight font-bold sm:text-2xl">{project.name}</span>
                    <img src={(project.lead ?? project.media[0]).src} alt="" className="panel-image" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        {projects.map((project) => (
          <ProjectSection key={project.id} project={project} />
        ))}

        <section id="about" aria-labelledby="about-title" className="gutter pt-28 pb-24 sm:pt-40">
          <h2 id="about-title" className="display title-slide text-[clamp(2.6rem,9.2vw,9.5rem)]">
            About me
          </h2>
          <div className="mt-10 grid gap-14 sm:mt-16 lg:grid-cols-12 lg:gap-16">
            <p className="max-w-[42ch] text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed lg:col-span-6">
              I like the whole path of building software: working out what people need, shaping the screens, and getting
              the data behind them right. Every project here taught me something the one before it didn’t, and I keep
              this page updated as I go.
            </p>
            <dl className="grid content-start gap-5 lg:col-span-6">
              {skills.map(({ area, tools }) => (
                <div key={area} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-lg font-bold">{area}</dt>
                  <dd className="text-lg">{tools}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="gutter pt-16 pb-28 sm:pt-24 sm:pb-40">
          <h2 id="contact-title" className="text-xl sm:text-3xl">
            I’m looking for a software engineering internship. Write to me.
          </h2>
          <a href={`mailto:${email}`} className="email display mt-5 inline-block text-[clamp(1.35rem,5.9vw,6.5rem)]">
            {email}
          </a>
          <ul className="mt-10 flex flex-wrap gap-3">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="button button-outline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="gutter pb-8">
        <p>© {new Date().getFullYear()} Tarik Šuta</p>
      </footer>
    </>
  )
}

export default App
