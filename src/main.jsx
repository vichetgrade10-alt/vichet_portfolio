import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/index.css'
import { applyContent } from '@/data/content'

async function boot() {
  try {
    const res = await fetch('/content.json', { cache: 'no-cache', signal: AbortSignal.timeout(2500) })
    if (res.ok && (res.headers.get('content-type') || '').includes('json')) applyContent(await res.json())
  } catch {
    /* no saved content yet: use the built-in data */
  }
  const Root = (await import('./App')).default
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Root />
    </StrictMode>,
  )
}
boot()
