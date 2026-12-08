import '@fontsource-variable/inter'
import { ViteReactSSG } from 'vite-react-ssg'
import './index.css'
import { routes } from './routes.tsx'

export const createRoot = ViteReactSSG({ routes })
