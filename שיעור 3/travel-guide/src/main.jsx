import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material'
import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import { prefixer } from 'stylis'
import rtlPlugin from 'stylis-plugin-rtl'
import App from './App.jsx'

const cache = createCache({ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] })

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: { main: '#2e7d5b' },
    background: { default: '#f3f6f1' }
  },
  typography: { fontFamily: 'Arial, sans-serif' },
  shape: { borderRadius: 12 },
  components: {
    MuiListItemButton: {
      styleOverrides: {
        root: {
          backgroundColor: 'white',
          marginBottom: 10,
          borderRadius: 12,
          boxShadow: '0 1px 4px rgba(0,0,0,0.12)'
        }
      }
    }
  }
})

createRoot(document.getElementById('root')).render(
  <CacheProvider value={cache}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </CacheProvider>
)