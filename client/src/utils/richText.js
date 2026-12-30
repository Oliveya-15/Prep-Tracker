// Formatted notes are stored as a small, safe subset of HTML inside the normal text block.
// The marker at the start tells them apart from older plain-text notes, so the server needs no change.
export const RT_MARK = '<!--rt-->'
// The marker can also carry the note's background colour: <!--rt bg=#fef3c7-->
const RT_RE = /^<!--rt(?: bg=(#[0-9a-fA-F]{3,8}))?-->/

export const isRich = (text) => typeof text === 'string' && RT_RE.test(text)
export const richBg = (text) => (isRich(text) ? text.match(RT_RE)[1] || null : null)
export const rtMark = (bg) => (bg ? `<!--rt bg=${bg}-->` : RT_MARK)
const richBody = (text) => text.replace(RT_RE, '')

// Is this colour dark? (so the text can switch to white on a dark note background)
export function isDarkColor(hex) {
  const h = (hex || '').replace('#', '')
  if (h.length !== 3 && h.length !== 6) return false
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16))
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5
}

// Bullet / number styles a list can have (stored as data-ls on the <ul> / <ol>; drawn by CSS in index.css)
export const UL_STYLES = ['disc', 'circle', 'square', 'dash', 'arrow', 'check', 'star', 'diamond']
export const OL_STYLES = ['decimal', 'lower-alpha', 'upper-alpha', 'lower-roman', 'upper-roman']
const LIST_STYLE_SET = new Set([...UL_STYLES, ...OL_STYLES])

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const ALLOWED = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'H1', 'H2', 'H3', 'P', 'DIV', 'BR', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'HR', 'MARK', 'SPAN', 'FONT'])
const DROP_WITH_CONTENT = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'LINK', 'META', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'MATH'])
const COLOR_RE = /^(#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*[\d.]+\s*)?\)|[a-z]{3,20})$/i

// Keep only colour / background-colour from inline styles; drop every other attribute.
function cleanStyle(style) {
  const out = []
  const color = style.color
  const bg = style.backgroundColor
  if (color && COLOR_RE.test(color.trim())) out.push(`color: ${color.trim()}`)
  if (bg && bg !== 'transparent' && COLOR_RE.test(bg.trim())) out.push(`background-color: ${bg.trim()}`)
  if (style.fontWeight === 'bold' || Number(style.fontWeight) >= 600) out.push('font-weight: 700')
  if (style.fontStyle === 'italic') out.push('font-style: italic')
  const deco = style.textDecorationLine || style.textDecoration || ''
  if (/underline/.test(deco)) out.push('text-decoration: underline')
  if (/line-through/.test(deco)) out.push('text-decoration: line-through')
  return out.join('; ')
}

function cleanNode(node, doc) {
  const frag = doc.createDocumentFragment()
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === 3) {
      frag.appendChild(doc.createTextNode(child.nodeValue))
    } else if (child.nodeType === 1) {
      const tag = child.tagName
      if (DROP_WITH_CONTENT.has(tag.toUpperCase())) continue
      const inner = cleanNode(child, doc)
      if (!ALLOWED.has(tag)) { frag.appendChild(inner); continue } // unknown tag: keep its text, drop the tag
      if (tag === 'FONT') {
        const span = doc.createElement('span')
        const c = child.getAttribute('color')
        if (c && COLOR_RE.test(c)) span.setAttribute('style', `color: ${c}`)
        span.appendChild(inner)
        frag.appendChild(span)
        continue
      }
      const el = doc.createElement(tag.toLowerCase())
      if (tag === 'SPAN' || tag === 'DIV' || tag === 'P' || tag === 'LI' || tag === 'B' || tag === 'I' || tag === 'U' || tag === 'S' || tag === 'MARK') {
        const s = cleanStyle(child.style)
        if (s) el.setAttribute('style', s)
      }
      if (tag === 'BLOCKQUOTE' && child.getAttribute('data-q') === '1') el.setAttribute('data-q', '1') // a real quote (made with the quote button)
      if (tag === 'UL' || tag === 'OL') {
        const ls = child.getAttribute('data-ls')
        if (ls && LIST_STYLE_SET.has(ls)) el.setAttribute('data-ls', ls)
      }
      el.appendChild(inner)
      frag.appendChild(el)
    }
  }
  return frag
}

// Takes any HTML and returns only the allowed tags / colours. Used when loading, saving and editing.
export function sanitizeHtml(html) {
  const doc = new DOMParser().parseFromString(`<body>${html || ''}</body>`, 'text/html')
  const holder = doc.createElement('div')
  holder.appendChild(cleanNode(doc.body, doc))
  return holder.innerHTML
}

// HTML shown inside the editor for a stored text block (plain-text notes are escaped, newlines kept).
export function toEditorHtml(text) {
  if (!text) return ''
  if (isRich(text)) return sanitizeHtml(richBody(text))
  return escapeHtml(text).replace(/\n/g, '<br>')
}

// Plain text of a stored text block — used to decide whether a note is empty, and for length checks.
export function toPlainText(text) {
  if (!text) return ''
  if (!isRich(text)) return text
  const doc = new DOMParser().parseFromString(`<body>${richBody(text)}</body>`, 'text/html')
  return (doc.body.innerText ?? doc.body.textContent ?? '').replace(/ /g, ' ')
}

// Does the stored block have anything worth saving? (An <hr> counts, an empty <br> doesn't.)
export function hasContent(text) {
  if (!text) return false
  if (!isRich(text)) return !!text.trim()
  return toPlainText(text).trim().length > 0 || /<hr\b/i.test(text)
}

// editor innerHTML -> stored text
export function fromEditorHtml(html, bg = null) {
  const clean = sanitizeHtml(html)
  return clean ? rtMark(bg) + clean : ''
}
