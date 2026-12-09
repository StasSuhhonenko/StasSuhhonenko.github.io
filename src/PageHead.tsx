import { Head } from 'vite-react-ssg'
import { previewPath, type Candidate } from './candidates/candidates.ts'
import { useLanguage } from './i18n/language-context.ts'
import { LANGUAGES, OG_LOCALES, SITE_URL, langPath } from './i18n/languages.ts'

/** Link-preview crawlers don't run JavaScript: these tags only count because they are prerendered. */
export function PageHead({ candidate }: { candidate?: Candidate }) {
  const { lang, resume } = useLanguage()
  const { name, headline, location, metaDescription } = resume.basics
  const title = `${name} — ${headline}`
  const url = `${SITE_URL}${candidate ? previewPath(candidate, lang) : langPath(lang)}`

  return (
    <Head>
      <html lang={lang} />
      <title>{title}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={url} />
      {candidate && <meta name="robots" content="noindex" />}
      {!candidate &&
        LANGUAGES.map((other) => (
          <link
            key={other}
            rel="alternate"
            hrefLang={other}
            href={`${SITE_URL}${langPath(other)}`}
          />
        ))}
      {!candidate && <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/`} />}

      <meta property="og:type" content="profile" />
      <meta property="og:site_name" content={name} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={`${SITE_URL}/og-image.jpg`} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${name}, ${headline}, ${location}`} />
      <meta property="og:locale" content={OG_LOCALES[lang]} />
      {LANGUAGES.filter((other) => other !== lang).map((other) => (
        <meta key={other} property="og:locale:alternate" content={OG_LOCALES[other]} />
      ))}
    </Head>
  )
}
