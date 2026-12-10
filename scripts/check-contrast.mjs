import { readFileSync } from 'node:fs'

const css = readFileSync('app/assets/css/main.css', 'utf8')

function lum(hex) {
  const c = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map(i => Number.parseInt(c.slice(i, i + 2), 16) / 255)
    .map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function ratio(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

function extractBlock(selector) {
  const start = css.indexOf(selector)
  const open = css.indexOf('{', start)
  let depth = 0
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++
    if (css[i] === '}') { depth--; if (depth === 0) return css.slice(open + 1, i) }
  }
}

function parseVars(block) {
  const out = {}
  for (const m of block.matchAll(/--([\w-]+):\s*([^;\n]+)/g)) {
    out[m[1]] = m[2].trim()
  }
  return out
}

// brand de @theme + :root + .dark
const brand = {}
for (const m of css.matchAll(/--color-brand-(\d+):\s*(#[0-9a-fA-F]{6})/g)) brand[`color-brand-${m[1]}`] = m[2]

const root = parseVars(extractBlock(':root'))
const dark = parseVars(extractBlock('.dark'))
const global = { ...brand, ...root }

function resolve(token, theme) {
  let t = token
  for (let i = 0; i < 5 && t; i++) {
    const m = /^var\((--[\w-]+)\)$/.exec(t)
    if (!m) return t
    t = theme[m[1].slice(2)] ?? global[m[1].slice(2)]
  }
  return t
}

const checks = [
  { name: 'texto sobre fondo', fg: 'text', bg: 'bg', min: 4.5 },
  { name: 'texto sobre superficie', fg: 'text', bg: 'bg-elevated', min: 4.5 },
  { name: 'muted sobre fondo', fg: 'text-muted', bg: 'bg', min: 4.5 },
  { name: 'dimmed sobre fondo', fg: 'text-dimmed', bg: 'bg', min: 4.5 },
  { name: 'titulares (primary) sobre fondo', fg: 'primary', bg: 'bg', min: 4.5 },
  { name: 'primary sobre superficie', fg: 'primary', bg: 'bg-elevated', min: 4.5 },
  { name: 'secondary sobre fondo', fg: 'secondary', bg: 'bg', min: 4.5 },
  { name: 'secondary sobre superficie', fg: 'secondary', bg: 'bg-elevated', min: 4.5 },
  { name: 'borde interactivo sobre fondo (UI 3:1)', fg: 'border-accented', bg: 'bg', min: 3 },
]

let failures = 0
for (const [themeName, theme] of [['LIGHT (Mint)', root], ['DARK (Matrix)', dark]]) {
  console.log(`\n=== ${themeName} ===`)
  for (const c of checks) {
    const fg = resolve(theme[`ui-${c.fg}`] ?? `var(--ui-${c.fg})`, theme)
    const bg = resolve(theme[`ui-${c.bg}`] ?? `var(--ui-${c.bg})`, theme)
    if (!fg?.startsWith('#') || !bg?.startsWith('#')) {
      console.log(`  ⚠ ${c.name}: no resuelto (${fg}, ${bg})`)
      continue
    }
    const r = ratio(fg, bg)
    const ok = r >= c.min
    if (!ok) failures++
    console.log(`  ${ok ? '✓' : '✗'} ${c.name}: ${r.toFixed(2)}:1 (min ${c.min}) — ${fg} sobre ${bg}`)
  }
}

console.log(failures === 0 ? '\nTODO CUMPLE AA' : `\n${failures} COMBINACIONES FALLAN`)
