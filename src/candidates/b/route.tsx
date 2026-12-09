import { Shell } from '../../Shell.tsx'
import { PreviewPlaceholder } from '../PreviewPlaceholder.tsx'

export function Component() {
  return (
    <Shell candidate="b">
      <PreviewPlaceholder candidate="b" />
    </Shell>
  )
}
