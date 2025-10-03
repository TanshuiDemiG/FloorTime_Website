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

function getFileName(s) {
  if (!s) return ''
  const parts = s.split('/')
  const last = parts[parts.length - 1] || s
  return last
}
function stripExt(name) {
  return (name || '').replace(/\.[^.]+$/, '')
}
function baseKeyFromItem(p) {
  const name = stripExt(getFileName(p.sourceRel || p.image || p.name || ''))
  const m = name.match(/^(.*?)(?:\s*\d+)?$/)
  const base = (m ? m[1] : name).trim()
  return base.toLowerCase()
}
function displayNameFromItem(p) {
  const name = stripExt(getFileName(p.sourceRel || p.image || p.name || ''))
  const m = name.match(/^(.*?)(?:\s*\d+)?$/)
  return (m ? m[1] : name).trim()
}
function groupVariants(items) {
  const map = new Map()
  for (const p of items) {
    const key = baseKeyFromItem(p)
    const disp = displayNameFromItem(p)
    if (!map.has(key)) map.set(key, { key, name: disp, items: [] })
    map.get(key).items.push(p)
  }
  // sort images within each variant group by numeric suffix if present
  for (const g of map.values()) {
    g.items.sort((a, b) => {
      const na = stripExt(getFileName(a.sourceRel || a.image || a.name || ''))
      const nb = stripExt(getFileName(b.sourceRel || b.image || b.name || ''))
      const ma = na.match(/(\d+)\s*$/)
      const mb = nb.match(/(\d+)\s*$/)
      const va = ma ? parseInt(ma[1], 10) : 0
      const vb = mb ? parseInt(mb[1], 10) : 0
      if (va !== vb) return va - vb
      return na.localeCompare(nb)
    })
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name))
}

// 统一根路径解析，避免相对路径在嵌套路由下 404
function ensureAbs(url) {
  if (!url) return ''
  if (/^(?:https?:)?\/\//.test(url)) return url
  const BASE_URL = (import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'
  const cleaned = String(url).replace(/^\/+/, '')
  return `${BASE_URL}${cleaned}`
}

export default function Series({ categoryKey, categoryRootName, title }) {
  const params = useParams()
  const seriesName = useMemo(() => decodeURIComponent(params.series || ''), [params.series])

  const [groups, setGroups] = useState([])
  const [activeKey, setActiveKey] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [blurPx] = useState(20) // 默认模糊固定为 20px

  useEffect(() => {
    const url = `${(import.meta && import.meta.env && import.meta.env.BASE_URL) ? import.meta.env.BASE_URL : '/'}api/products.json`
    fetch(url)
      .then(r => r.json())
      .then(data => {
        const arr = (data[categoryKey] || [])
        const filtered = arr.filter(p => {
          const rel = p.sourceRel || p.sourcePath || ''
          const g = extractGroupNameFromRel(rel, categoryRootName) || 'General'
          return g === seriesName
        })
        // 创建 MainView（AA/AAA）独立系列 + 其他变体系列
        const isAA = (it) => {
          const n = stripExt(getFileName(it.sourceRel || it.image || it.name || ''))
          const upper = n.toUpperCase()
          return upper.startsWith('AA')
        }
        const mainViewItems = filtered.filter(isAA)
        const otherItems = filtered.filter(it => !isAA(it))
        const variantGroups = groupVariants(otherItems)
        const finalGroups = [
          ...(mainViewItems.length > 0 ? [{ key: 'mainview', name: 'MainView', items: mainViewItems }] : []),
          ...variantGroups
        ]
        setGroups(finalGroups)
        setActiveKey(finalGroups[0]?.key || '')
        setActiveIndex(0)
      })
      .catch(() => {
        setGroups([])
        setActiveKey('')
        setActiveIndex(0)
      })
  }, [categoryKey, categoryRootName, seriesName])

  const activeGroup = useMemo(() => groups.find(g => g.key === activeKey) || null, [groups, activeKey])
  const activeImage = activeGroup?.items[activeIndex]?.image || ''
  const currentItem = activeGroup?.items[activeIndex] || null

  return (
    <section className="series-page">
      <h2>{title} · {seriesName}</h2>

      {/* 背景模糊底色（随选中图片动态切换） */}
      {activeImage && (
        <div className="series-bg-wrap" aria-hidden="true">
          <div className="series-bg" style={{ backgroundImage: `url(${ensureAbs(activeImage)})`, filter: `blur(${blurPx}px)` }}></div>
          <div className="series-bg-mask"></div>
        </div>
      )}

      {/* 顶部系列变体标签（含 MainView） */}
      <div className="series-tabs" role="tablist" aria-label="Variant groups">
        {groups.map(g => (
          <button
            role="tab"
            aria-selected={g.key === activeKey}
            key={g.key}
            className={`series-tab${g.key === activeKey ? ' active' : ''}`}
            onClick={() => { setActiveKey(g.key); setActiveIndex(0) }}
          >
            <img src={ensureAbs(g.items[0]?.image)} alt={g.name} className="series-tab-thumb" />
            <span className="series-tab-label">{g.name}</span>
          </button>
        ))}
      </div>

      {/* 主查看区：图片轮播 + 缩略图导航 + 点击放大 */}
      {activeGroup && activeGroup.items.length > 0 && (
        <div className="series-viewer">
          <button className="carousel-nav prev" onClick={() => setActiveIndex(i => (i > 0 ? i - 1 : activeGroup.items.length - 1))} aria-label="上一张">‹</button>

          <img
            className="series-main-img"
            src={ensureAbs(activeGroup.items[activeIndex]?.image)}
            alt={activeGroup.items[activeIndex]?.name}
            onClick={() => setZoomOpen(true)}
          />

          <button className="carousel-nav next" onClick={() => setActiveIndex(i => (i < activeGroup.items.length - 1 ? i + 1 : 0))} aria-label="下一张">›</button>

          <div className="series-thumbs" role="listbox" aria-label="缩略图">
            {activeGroup.items.map((it, idx) => (
              <button
                role="option"
                aria-selected={idx === activeIndex}
                key={(it.image || '') + idx}
                className={`thumb${idx === activeIndex ? ' active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <img src={ensureAbs(it.image)} alt={it.name} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 图片详细内容说明 */}
      {currentItem && (
        <div className="series-details">
          <h3>{displayNameFromItem(currentItem) || '图片详情'}</h3>
          <div className="detail-grid">
            <div className="detail-row"><span className="detail-label">系列</span><span className="detail-value">{seriesName}</span></div>
            <div className="detail-row"><span className="detail-label">分类</span><span className="detail-value">{title}</span></div>
            <div className="detail-row"><span className="detail-label">文件</span><span className="detail-value">{getFileName(currentItem?.image)}</span></div>
            {currentItem?.sourceRel && (
              <div className="detail-row"><span className="detail-label">来源</span><span className="detail-value">{currentItem.sourceRel}</span></div>
            )}
            <div className="detail-desc">如需更多信息，请查看系列文档或联系支持。</div>
          </div>
        </div>
      )}

      {/* 放大查看（点击主图打开，点击遮罩关闭） */}
      {zoomOpen && activeGroup && activeGroup.items.length > 0 && (
        <div className="zoom-modal" onClick={() => setZoomOpen(false)}>
          <img className="zoom-img" src={ensureAbs(activeGroup.items[activeIndex]?.image)} alt={activeGroup.items[activeIndex]?.name} />
        </div>
      )}
    </section>
  )
}