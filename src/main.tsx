import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { initStorage } from './lib/storage'

// 저장된 값(찜 목록, 나라, 듣던 곡 등)을 먼저 읽고 나서 앱을 그림
initStorage().finally(async () => {
  const { default: App } = await import('./App.tsx')
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
