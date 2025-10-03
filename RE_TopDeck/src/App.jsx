import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Link, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Hybrid from './pages/Hybrid.jsx'
import Laminate from './pages/Laminate.jsx'
import Engineered from './pages/Engineered.jsx'
import Contact from './pages/Contact.jsx'
import Documents from './pages/Documents.jsx'
import './App.css'
import Category from './pages/Category.jsx'
import Series from './pages/Series.jsx'

function usePageMeta() {
  const location = useLocation()
  useEffect(() => {
    const route = location.pathname
    const titleMap = {
      '/': 'FloorTime – Home',
      '/hybrid': 'Hybrid Floors – FloorTime',
      '/laminate': 'Laminate Floors – FloorTime',
      '/engineered': 'Engineered Floors – FloorTime',
      '/contact': 'Contact – FloorTime',
    }
    const descMap = {
      '/': 'Replica site homepage with categories and brand showcase.',
      '/hybrid': 'Explore hybrid floors (placeholder products).',
      '/laminate': 'Explore laminate floors (placeholder products).',
      '/engineered': 'Explore engineered floors (placeholder products).',
      '/contact': 'Get in touch for quotes and availability.',
    }
    document.title = titleMap[route] || 'FloorTime'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', descMap[route] || '')
    else {
      const m = document.createElement('meta')
      m.setAttribute('name', 'description')
      m.setAttribute('content', descMap[route] || '')
      document.head.appendChild(m)
    }
  }, [location])
}

function App() {
  usePageMeta()
  const isProd = import.meta && import.meta.env && import.meta.env.PROD
  const BASE_URL = (import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'
  const logoSrc = `${BASE_URL}files/LOGO.jpg`
  return (
    <>
      <header className="site-header">
        <nav className="nav">
          <div className="brand">
            <img src={logoSrc} alt="FloorTime Logo" style={{ height: 32, borderRadius: 4, marginRight: 8 }} />
            <Link className="logo" to="/">FloorTime</Link>
          </div>
          <div className="links">
            <Link to="/">Home</Link>
            <Link to="/hybrid">Hybrid Floors</Link>
            <Link to="/laminate">Laminate Floors</Link>
            <Link to="/engineered">Engineered Floors</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/documents">Documents</Link>
          </div>
        </nav>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* 分类入口页：展示系列列表 */}
          <Route path="/hybrid" element={<Category categoryKey="hybrid" categoryRootName="1 Hybrid Floors" title="Hybrid Floors" />} />
          <Route path="/laminate" element={<Category categoryKey="laminate" categoryRootName="2 Laminate Floors" title="Laminate Floors" />} />
          <Route path="/engineered" element={<Category categoryKey="engineered" categoryRootName="3 Engineered Floors" title="Engineered Floors" />} />

          {/* 系列详情页：展示该系列所有图片 */}
          <Route path="/hybrid/:series" element={<Series categoryKey="hybrid" categoryRootName="1 Hybrid Floors" title="Hybrid Floors" />} />
          <Route path="/laminate/:series" element={<Series categoryKey="laminate" categoryRootName="2 Laminate Floors" title="Laminate Floors" />} />
          <Route path="/engineered/:series" element={<Series categoryKey="engineered" categoryRootName="3 Engineered Floors" title="Engineered Floors" />} />

          {/* 保留其他页 */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/documents" element={<Documents />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="footer-title">About</div>
            <p className="footer-text">Replica flooring website for demo purpose.</p>
          </div>
          <div>
            <div className="footer-title">Quick Links</div>
            <div className="footer-links">
              <Link to="/hybrid">Hybrid</Link>
              <Link to="/laminate">Laminate</Link>
              <Link to="/engineered">Engineered</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <div className="footer-title">Contact</div>
            <p className="footer-text">Email: info@example.com</p>
            <p className="footer-text">Phone: 0000 000 000</p>
            <div className="footer-icons">
              <a href="#" aria-label="Facebook"><img src={`${BASE_URL}icons/facebook.svg`} alt="facebook" /></a>
              <a href="#" aria-label="Instagram"><img src={`${BASE_URL}icons/instagram.svg`} alt="instagram" /></a>
              <a href="#" aria-label="LinkedIn"><img src={`${BASE_URL}icons/linkedin.svg`} alt="linkedin" /></a>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 12, color: '#999' }}>© FloorTime</div>
      </footer>
    </>
  )
}

export default App
