import '@fontsource-variable/tektur'
import '@fontsource-variable/exo-2'
import './starfield.css'
import { Shell } from '../../Shell.tsx'
import StarfieldApp from './App.tsx'

export function Component() {
  return (
    <Shell candidate="a">
      <StarfieldApp />
    </Shell>
  )
}
