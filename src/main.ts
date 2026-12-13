import '@fontsource-variable/exo-2'
import '@fontsource-variable/tektur'
import { ViteReactSSG } from 'vite-react-ssg'
import './index.css'
import { routes } from './routes.tsx'

export const createRoot = ViteReactSSG({ routes })
