import { useEffect, useState } from 'react'

export default function Documents() {
  const [docs, setDocs] = useState([])
  useEffect(() => {
    const isProd = import.meta && import.meta.env && import.meta.env.PROD
    const endpoint = '/api/docs.json'
    fetch(endpoint)
      .then(r => r.json())
      .then(setDocs)
      .catch(() => setDocs([]))
  }, [])

  // 统一根路径解析
  const ensureAbs = (url) => {
    if (!url) return ''
    if (/^(?:https?:)?\/\//.test(url)) return url
    return url.startsWith('/') ? url : '/' + url.replace(/^\/+/, '')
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