import { MAIN_ID } from '../../components/SkipLink.tsx'
import { NavBar } from './NavBar.tsx'
import { CARD } from './Release.tsx'
import { Education, Experience, LanguagesCard, Projects, SkillsCard } from './Sections.tsx'
import { useChangelog } from './useChangelog.ts'

export default function ChangelogApp() {
  return (
    <div id="top" data-candidate="b" className="min-h-dvh">
      <SkipLink />
      <NavBar />
      <div className="mx-auto flex max-w-[75rem] flex-col gap-12 px-8 pt-6 pb-24 max-sm:gap-8 max-sm:px-4 max-sm:pt-4 max-sm:pb-16">
        <Hero />
        {/* DOM order Profile, main, Skills, Languages reads well everywhere; the grid places them. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[300px_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto_1fr] lg:gap-x-8">
          <Profile />
          <main
            id={MAIN_ID}
            tabIndex={-1}
            className="flex min-w-0 flex-col gap-12 outline-none sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-4 lg:row-start-1"
          >
            <Projects />
            <Experience />
            <Education />
          </main>
          <SkillsCard className="lg:col-start-1 lg:row-start-2" />
          <LanguagesCard className="self-start lg:col-start-1 lg:row-start-3" />
        </div>
      </div>
    </div>
  )
}

function Hero() {
  const { cl, extra, resume } = useChangelog()

  return (
    <header className="flex max-w-[46rem] flex-col gap-4">
      <p className="text-muted font-mono text-sm tracking-[0.04em] uppercase">{cl.eyebrow}</p>
      <h1 className="text-heading text-[clamp(2rem,5vw,3.5rem)]/[1.08] font-semibold tracking-[-0.03em]">
        {resume.basics.headline}. <span className="text-brand">{extra.headlineHighlight}</span>
      </h1>
      <p className="text-muted max-w-[38rem] text-xl/[1.6] max-sm:text-lg">{extra.lede}</p>
    </header>
  )
}

function Profile() {
  const { cl, extra, resume } = useChangelog()
  const { name, location, email, linkedin, github, photo } = resume.basics
  const secondary = 'bg-inset rounded-xl px-3 py-2.5 text-center text-[15px] font-medium'

  return (
    <aside
      aria-label={cl.profile}
      className={`${CARD} flex flex-col gap-5 p-6 max-sm:p-5 sm:col-span-2 sm:max-lg:flex-row sm:max-lg:flex-wrap sm:max-lg:items-center sm:max-lg:justify-between lg:col-span-1 lg:col-start-1 lg:row-start-1`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          {photo && (
            <img
              src={photo}
              alt=""
              width={72}
              height={72}
              className="block size-[72px] flex-none rounded-[18px] object-cover object-[center_25%]"
            />
          )}
          <div className="flex flex-col">
            <span className="text-heading text-[19px]/[1.3] font-semibold">{name}</span>
            <span className="text-muted text-[15px]">{location}</span>
          </div>
        </div>
        <p className="bg-inset inline-flex items-center gap-2 self-start rounded-full py-1.5 pr-3.5 pl-2.5 text-sm font-medium">
          <span aria-hidden="true" className="bg-ok block size-2.5 flex-none rounded-full" />
          {extra.availability}
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:max-lg:flex-[0_1_300px]">
        <a
          href={`mailto:${email}`}
          className="bg-cta text-cta-ink flex min-h-11 items-center justify-center rounded-xl px-4 py-3 font-semibold"
        >
          {cl.emailMe}
        </a>
        <div className="grid grid-cols-2 gap-2">
          <a href={github} target="_blank" rel="noreferrer" className={secondary}>
            GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer" className={secondary}>
            LinkedIn
          </a>
        </div>
      </div>
    </aside>
  )
}

function SkipLink() {
  const { labels } = useChangelog()

  return (
    <a
      href={`#${MAIN_ID}`}
      className="bg-cta text-cta-ink fixed top-3 left-3 z-50 -translate-y-20 rounded-full px-4 py-2 text-sm font-semibold transition-transform focus:translate-y-0 print:hidden"
    >
      {labels.skipToContent}
    </a>
  )
}
