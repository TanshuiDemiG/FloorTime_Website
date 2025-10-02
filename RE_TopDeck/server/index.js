const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')

const app = express()
app.use(cors())

// Absolute path to RESOURCE folder
const RESOURCE_ROOT = path.resolve(__dirname, '..', '..', 'RESOURCE')

// Serve static files under /files from RESOURCE
app.use('/files', express.static(RESOURCE_ROOT))

// Utility: recursively list files with extensions
function listFiles(dir, exts) {
  const out = []
  const items = fs.readdirSync(dir, { withFileTypes: true })
  for (const it of items) {
    const full = path.join(dir, it.name)
    if (it.isDirectory()) {
      out.push(...listFiles(full, exts))
    } else {
      const ext = path.extname(it.name).toLowerCase()
      if (!exts || exts.includes(ext)) {
        out.push(full)
      }
    }
  }
  return out
}

// Normalize to web path under /files
function toWebPath(fullPath) {
  const rel = path.relative(RESOURCE_ROOT, fullPath)
  return '/files/' + rel.split(path.sep).join('/')
}

// API: products - collect images under 1 Hybrid Floors, 2 Laminate Floors, 3 Engineered Floors
app.get('/api/products', (req, res) => {
  try {
    const categories = [
      { key: 'hybrid', dir: path.join(RESOURCE_ROOT, '1 Hybrid Floors') },
      { key: 'laminate', dir: path.join(RESOURCE_ROOT, '2 Laminate Floors') },
      { key: 'engineered', dir: path.join(RESOURCE_ROOT, '3 Engineered Floors') },
    ]

    const imgExts = ['.jpg', '.jpeg', '.png', '.svg']
    const payload = {}

    for (const cat of categories) {
      if (!fs.existsSync(cat.dir)) { payload[cat.key] = []; continue }
      const files = listFiles(cat.dir, imgExts)
      payload[cat.key] = files.map(f => ({
        name: path.basename(f, path.extname(f)),
        image: toWebPath(f),
        sourcePath: f,
      }))
    }

    res.json(payload)
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Failed to list products' })
  }
})

// API: docs - list PDFs and DOCX in Documents and Floor related material
app.get('/api/docs', (req, res) => {
  try {
    const docDirs = [
      path.join(RESOURCE_ROOT, 'Documents'),
      path.join(RESOURCE_ROOT, 'Floor related material'),
    ]
    const docExts = ['.pdf', '.docx', '.doc']
    const items = []
    for (const d of docDirs) {
      if (!fs.existsSync(d)) continue
      const files = listFiles(d, docExts)
      items.push(...files.map(f => ({
        name: path.basename(f),
        path: toWebPath(f),
        ext: path.extname(f).toLowerCase(),
      })))
    }
    res.json(items)
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Failed to list docs' })
  }
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
  console.log(`Serving RESOURCE at /files -> ${RESOURCE_ROOT}`)
})