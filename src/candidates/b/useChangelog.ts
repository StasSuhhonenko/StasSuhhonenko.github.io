import { useLanguage } from '../../i18n/language-context.ts'
import { content } from './content.ts'
import { changelogLabels } from './labels.ts'

export function useChangelog() {
  const language = useLanguage()
  return { ...language, cl: changelogLabels[language.lang], extra: content[language.lang] }
}
