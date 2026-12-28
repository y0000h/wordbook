import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import '@fontsource-variable/hahmlet'
import './index.css'
import App from './App.jsx'
import { theme } from './theme.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* enableCssLayer: MUI의 모양보다 index.css에 적은 모양이 항상 이기게 한다 */}
    <StyledEngineProvider enableCssLayer>
      {/* noSsr: 저장해 둔 낮/밤을 첫 화면부터 바로 쓴다 */}
      <ThemeProvider theme={theme} noSsr>
        <App />
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>,
)
