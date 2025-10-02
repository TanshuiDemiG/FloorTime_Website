import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&')
}

function extractGroupNameFromRel(rel, categoryRootName) {
  if (!rel) return null
  const pattern = new RegExp(`${escapeRegExp(categoryRootName)}[\\\\/](.+?)[\\\\/]`)
  const match = rel.match(pattern)
  return match ? match[1] : null
}

export default function Series({ categoryKey, categoryRootName, title }) {
  const params = useParams()
  const seriesName = useMemo(() => decodeURIComponent(params.series || ''), [params.series])
  const [items, setItems] = useState([])

  useEffect(() => {
    const isProd = import.meta && import.meta.env && import.meta.env.PROD
-   const url = isProd ? 'api/products.json' : 'http://localhost:3001/api/products'
+   const url = 'api/products.json'
    fetch(url)
      .then(r => r.json())
      .then(data => {
        const arr = (data[categoryKey] || [])
        const filtered = arr.filter(p => {
          const rel = p.sourceRel || p.sourcePath || ''
          const g = extractGroupNameFromRel(rel, categoryRootName) || 'General'
          return g === seriesName
        })
        setItems(filtered)
      })
      .catch(() => setItems([]))
  }, [categoryKey, categoryRootName, seriesName])

  return (
    <section>
      <h2>{title} · {seriesName}</h2>
      <div className="grid">
        {items.map((p, i) => (
          <div className="card" key={(p.image || '') + i}>
            <img className="card-media" src={p.image} alt={p.name} />
            <div className="card-body">
              <h3 className="card-title">{p.name}</h3>
              <p className="card-text">资源图片</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}