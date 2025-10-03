import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'

export default function Home() {
  return (
    <>
      {/* Hero 保留 */}
      <section className="hero">
        <h1>Quality Floorboards</h1>
        <p>Australia's leading importer and supplier.</p>
        <div style={{ marginTop: 24 }}>
          <a href="/contact" className="btn">Get in touch</a>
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
            <img className="brand-logo" src="brands/brand1.svg" alt="Brand A" />
          </div>
          <div className="brand-card">
            <img className="brand-logo" src="brands/brand2.svg" alt="Brand B" />
          </div>
          <div className="brand-card">
            <img className="brand-logo" src="brands/brand3.svg" alt="Brand C" />
          </div>
        </div>
      </section>

      {/* CTA 区 */}
      <section className="section">
        <div className="cta">
          <h3 className="cta-title">Ready to start your project?</h3>
          <p>Contact us for quotes, availability, and technical documents.</p>
          <div style={{ marginTop: 12 }}>
            <a className="btn" href="/contact">Contact us</a>
          </div>
        </div>
      </section>
    </>
  )
}