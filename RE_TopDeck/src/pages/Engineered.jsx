import { useEffect, useState } from 'react'

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&')
}

function extractGroupNameFromRel(rel, categoryRootName) {
  if (!rel) return null
  const pattern = new RegExp(`${escapeRegExp(categoryRootName)}[\\\\/](.+?)[\\\\/]`)
  const match = rel.match(pattern)
  return match ? match[1] : null
}

function groupBySeries(list, categoryRootName) {
  const map = new Map()
  for (const p of list) {
    const rel = p.sourceRel || p.sourcePath || ''
    const g = extractGroupNameFromRel(rel, categoryRootName) || 'General'
    if (!map.has(g)) map.set(g, [])
    map.get(g).push(p)
  }
  return Array.from(map.entries()).map(([name, items]) => ({ name, items }))
}

// 统一根路径解析，避免相对路径在嵌套路由下 404
function ensureAbs(url) {
  if (!url) return ''
  if (/^(?:https?:)?\/\//.test(url)) return url
  const BASE_URL = (import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'
  const cleaned = String(url).replace(/^\/+/, '')
  return `${BASE_URL}${cleaned}`
}

export default function Engineered() {
  const [groups, setGroups] = useState([])
  useEffect(() => {
    const isProd = import.meta && import.meta.env && import.meta.env.PROD
    fetch(`${(import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'}api/products.json`)
      .then(r => r.json())
      .then(data => setGroups(groupBySeries((data.engineered || []), '3 Engineered Floors')))
      .catch(() => setGroups([]))
  }, [])

  return (
    <section>
      <h2>Engineered Floors</h2>
      {groups.map((g) => (
        <div key={g.name} style={{ marginTop: 24 }}>
          <div className="section-title">{g.name}</div>
          <div className="grid">
            {g.items.map((p, i) => (
              <div className="card" key={(p.image || '') + i}>
                <img className="card-media" src={ensureAbs(p.image)} alt={p.name} />
                <div className="card-body">
                  <h3 className="card-title">{p.name}</h3>
                  <p className="card-text">Resource image</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}