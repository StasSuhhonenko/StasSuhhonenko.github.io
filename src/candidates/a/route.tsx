import { Shell } from '../../Shell.tsx'
import { PreviewPlaceholder } from '../PreviewPlaceholder.tsx'

export function Component() {
  return (
    <Shell candidate="a">
      <PreviewPlaceholder candidate="a" />
    </Shell>
  )
}
