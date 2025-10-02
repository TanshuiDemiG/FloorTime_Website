import { useEffect, useState } from 'react'

export default function Documents() {
  const [docs, setDocs] = useState([])
  useEffect(() => {
    const isProd = import.meta && import.meta.env && import.meta.env.PROD
-   const endpoint = isProd ? 'api/docs.json' : 'http://localhost:3001/api/docs'
+   const endpoint = 'api/docs.json'
    fetch(endpoint)
      .then(r => r.json())
      .then(setDocs)
      .catch(() => setDocs([]))
  }, [])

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
                <a className="btn" href={d.path} target="_blank" rel="noopener noreferrer">Open</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}