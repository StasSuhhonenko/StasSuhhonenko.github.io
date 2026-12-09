import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './changelog.css'
import { Shell } from '../../Shell.tsx'
import ChangelogApp from './App.tsx'

export function Component() {
  return (
    <Shell candidate="b">
      <ChangelogApp />
    </Shell>
  )
}
