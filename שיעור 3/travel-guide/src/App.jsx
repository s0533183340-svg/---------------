import { Routes, Route } from 'react-router'
import Layout from './Layout.jsx'
import Home from './Home.jsx'
import SitesList from './SitesList.jsx'
import SitePage from './SitePage.jsx'
import NotFound from './NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sites" element={<SitesList />} />
        <Route path="/sites/:id" element={<SitePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}