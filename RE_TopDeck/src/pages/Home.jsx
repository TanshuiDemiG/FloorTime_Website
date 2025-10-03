import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'

// 统一根路径解析
function ensureAbs(url) {
  if (!url) return ''
  if (/^(?:https?:)?\/\//.test(url)) return url
  const BASE_URL = (import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'
  const cleaned = String(url).replace(/^\/+/, '')
  return `${BASE_URL}${cleaned}`
}

export default function Home() {
  return (
    <>
      {/* Hero 保留 */}
      <section className="hero">
        <h1>Quality Floorboards</h1>
        <p>Australia's leading importer and supplier.</p>
        <div style={{ marginTop: 24 }}>
          <Link to="/contact" className="btn">Get in touch</Link>
        </div>
      </section>

      {/* 服务/优势区 */}
      <section className="section">
        <SectionTitle title="Why choose us" subtitle="We focus on quality, service, and value" />
        <div className="services">
          <div className="service-card">
            <h3 className="service-title">Quality Assurance</h3>
            <p className="service-text">Strict standards and curated collections.</p>
          </div>
          <div className="service-card">
            <h3 className="service-title">Reliable Supply</h3>
            <p className="service-text">Consistent stock and timely delivery.</p>
          </div>
          <div className="service-card">
            <h3 className="service-title">Support & Warranty</h3>
            <p className="service-text">Documentation and customer service.</p>
          </div>
        </div>
      </section>

      {/* 合作品牌区 */}
      <section className="section">
        <SectionTitle title="Trusted by brands" subtitle="Showcasing some of our partners" />
        <div className="brand-strip">
          <div className="brand-card">
            <img className="brand-logo" src={ensureAbs('brands/brand1.svg')} alt="Brand A" />
          </div>
          <div className="brand-card">
            <img className="brand-logo" src={ensureAbs('brands/brand2.svg')} alt="Brand B" />
          </div>
          <div className="brand-card">
            <img className="brand-logo" src={ensureAbs('brands/brand3.svg')} alt="Brand C" />
          </div>
        </div>
      </section>

      {/* CTA 区 */}
      <section className="section">
        <div className="cta">
          <h3 className="cta-title">Ready to start your project?</h3>
          <p>Contact us for quotes, availability, and technical documents.</p>
          <div style={{ marginTop: 12 }}>
            <Link className="btn" to="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  )
}