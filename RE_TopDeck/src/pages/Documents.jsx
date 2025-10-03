import { useEffect, useState } from 'react'

export default function Documents() {
  const [docs, setDocs] = useState([])
  useEffect(() => {
    const isProd = import.meta && import.meta.env && import.meta.env.PROD
    const BASE_URL = (import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'
    const endpoint = `${BASE_URL}api/docs.json`
    fetch(endpoint)
      .then(r => r.json())
      .then(setDocs)
      .catch(() => setDocs([]))
  }, [])

  // 统一根路径解析
  function ensureAbs(url) {
    if (!url) return ''
    if (/^(?:https?:)?\/\//.test(url)) return url
    const BASE_URL = (import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'
    const cleaned = String(url).replace(/^\/+/, '')
    return `${BASE_URL}${cleaned}`
  }

  return (
    <section>
      <h2>Documents & Downloads</h2>
      <p>Warranty guides, installation instructions, and data sheets from RESOURCE.</p>
      <div className="grid">
        {docs.map((d, i) => (
          <div className="card" key={d.path + i}>
            <div className="card-body">
              <h3 className="card-title">{d.name}</h3>
              <p className="card-text">{(d.ext || '').toString().toUpperCase()} file</p>
              <div style={{ marginTop: 8 }}>
                <a className="btn" href={ensureAbs(d.path)} target="_blank" rel="noopener noreferrer">Open</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}