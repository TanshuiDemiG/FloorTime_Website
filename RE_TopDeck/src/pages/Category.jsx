import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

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

export default function Category({ categoryKey, categoryRootName, title }) {
  const [groups, setGroups] = useState([])
  useEffect(() => {
    const isProd = import.meta && import.meta.env && import.meta.env.PROD
    fetch(`${(import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'}api/products.json`)
      .then(r => r.json())
      .then(data => {
        const arr = (data[categoryKey] || [])
        setGroups(groupBySeries(arr, categoryRootName))
      })
      .catch(() => setGroups([]))
  }, [categoryKey, categoryRootName])

  return (
    <section>
      <h2>{title}</h2>
      {groups.map((g) => (
        <div key={g.name} style={{ marginTop: 24 }}>
          {/* 移除顶部的小标题，仅保留缩略图卡片 */}
          <div className="grid">
            {/* 使用每个系列中的第一张图片作为封面 */}
            {g.items.length > 0 && (
              <div className="card card-full" key={g.name}>
                <img className="card-media" src={ensureAbs(g.items[0].image)} alt={g.name} />
                <div className="card-body">
                  <h3 className="card-title">{g.name}</h3>
                  <p className="card-text">点击进入系列详情</p>
                  <div style={{ marginTop: 8 }}>
                    <Link className="btn" to={`/${categoryKey}/${encodeURIComponent(g.name)}`}>查看系列</Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}