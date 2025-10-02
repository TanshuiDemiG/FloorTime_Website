// Static generator: copy RESOURCE into public/files and output public/api/products.json & docs.json
// Cross-platform Node script, no external deps

const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..')
const RESOURCE_ROOT = path.resolve(ROOT, '..', 'RESOURCE')
const PUBLIC_DIR = path.resolve(ROOT, 'public')
const FILES_DIR = path.join(PUBLIC_DIR, 'files')
const API_DIR = path.join(PUBLIC_DIR, 'api')

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function listFiles(dir, exts) {
  const out = []
  const items = fs.readdirSync(dir, { withFileTypes: true })
  for (const it of items) {
    const full = path.join(dir, it.name)
    if (it.isDirectory()) {
      out.push(...listFiles(full, exts))
    } else {
      const ext = path.extname(it.name).toLowerCase()
      if (!exts || exts.includes(ext)) out.push(full)
    }
  }
  return out
}

function relFromResource(full) {
  return path.relative(RESOURCE_ROOT, full).split(path.sep).join('/')
}

function toWebPath(rel) {
  return 'files/' + rel
}

function copyResource() {
  if (!fs.existsSync(RESOURCE_ROOT)) {
    console.warn('RESOURCE folder not found at', RESOURCE_ROOT)
    return false
  }
  ensureDir(FILES_DIR)
  const all = listFiles(RESOURCE_ROOT)
  for (const f of all) {
    const rel = path.relative(RESOURCE_ROOT, f)
    const dest = path.join(FILES_DIR, rel)
    ensureDir(path.dirname(dest))
    fs.copyFileSync(f, dest)
  }
  return true
}

function generateProducts() {
  const imgExts = ['.jpg', '.jpeg', '.png', '.svg']
  const categories = [
    { key: 'hybrid', dirName: '1 Hybrid Floors' },
    { key: 'laminate', dirName: '2 Laminate Floors' },
    { key: 'engineered', dirName: '3 Engineered Floors' },
  ]
  const payload = {}
  for (const c of categories) {
    const dir = path.join(RESOURCE_ROOT, c.dirName)
    if (!fs.existsSync(dir)) { payload[c.key] = []; continue }
    const files = listFiles(dir, imgExts)
    payload[c.key] = files.map(f => {
      const rel = relFromResource(f)
      return {
        name: path.basename(f, path.extname(f)),
        image: toWebPath(rel),
        sourceRel: rel,
      }
    })
  }
  ensureDir(API_DIR)
  fs.writeFileSync(path.join(API_DIR, 'products.json'), JSON.stringify(payload, null, 2))
}

function generateDocs() {
  const docExts = ['.pdf', '.docx', '.doc']
  const docDirs = ['Documents', 'Floor related material']
  const items = []
  for (const name of docDirs) {
    const dir = path.join(RESOURCE_ROOT, name)
    if (!fs.existsSync(dir)) continue
    const files = listFiles(dir, docExts)
    for (const f of files) {
      const rel = relFromResource(f)
      items.push({
        name: path.basename(f),
        path: toWebPath(rel),
        ext: path.extname(f).toLowerCase(),
      })
    }
  }
  ensureDir(API_DIR)
  fs.writeFileSync(path.join(API_DIR, 'docs.json'), JSON.stringify(items, null, 2))
}

function main() {
  console.log('Static generate start')
  console.log('RESOURCE_ROOT:', RESOURCE_ROOT)
  ensureDir(PUBLIC_DIR)
  const ok = copyResource()
  if (!ok) {
    console.warn('RESOURCE missing, skip static generation locally.')
    if (process.env.CI) {
      console.error('RESOURCE missing on CI. Please commit the top-level RESOURCE folder to the repository to generate public files and APIs.')
      process.exit(1)
    }
    return
  }
  console.log('Copied RESOURCE -> public/files')
  generateProducts()
  console.log('Wrote public/api/products.json')
  generateDocs()
  console.log('Wrote public/api/docs.json')
  console.log('Done')
}

main()