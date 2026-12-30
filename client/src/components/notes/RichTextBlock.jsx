import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Bold, Italic, Underline, Strikethrough, Highlighter, Palette, Heading1, Heading2, Heading3,
  List, ListOrdered, Quote, Minus, RemoveFormatting, PaintBucket, IndentIncrease, IndentDecrease, ListTree,
} from 'lucide-react'
import { OL_STYLES, UL_STYLES, fromEditorHtml, hasContent, isDarkColor, richBg, rtMark, toEditorHtml } from '../../utils/richText.js'

const TEXT_COLORS = [
  { label: 'Black', value: '#111827' }, { label: 'Dark grey', value: '#374151' }, { label: 'Grey', value: '#6b7280' }, { label: 'Light grey', value: '#9ca3af' },
  { label: 'Silver', value: '#d1d5db' }, { label: 'White', value: '#ffffff' }, { label: 'Maroon', value: '#7f1d1d' }, { label: 'Brown', value: '#78350f' },
  { label: 'Red', value: '#dc2626' }, { label: 'Orange', value: '#ea580c' }, { label: 'Amber', value: '#d97706' }, { label: 'Yellow', value: '#ca8a04' },
  { label: 'Lime', value: '#65a30d' }, { label: 'Green', value: '#16a34a' }, { label: 'Emerald', value: '#059669' }, { label: 'Teal', value: '#0d9488' },
  { label: 'Cyan', value: '#0891b2' }, { label: 'Sky', value: '#0284c7' }, { label: 'Blue', value: '#2563eb' }, { label: 'Indigo', value: '#4f46e5' },
  { label: 'Violet', value: '#7c3aed' }, { label: 'Purple', value: '#9333ea' }, { label: 'Fuchsia', value: '#c026d3' }, { label: 'Pink', value: '#db2777' },
  { label: 'Rose', value: '#e11d48' }, { label: 'Dark red', value: '#991b1b' }, { label: 'Dark orange', value: '#9a3412' }, { label: 'Olive', value: '#854d0e' },
  { label: 'Dark green', value: '#166534' }, { label: 'Navy', value: '#1e40af' }, { label: 'Deep purple', value: '#6b21a8' }, { label: 'Black blue', value: '#0f172a' },
]
const HIGHLIGHTS = [
  { label: 'Lemon', value: '#fef08a' }, { label: 'Yellow', value: '#fde68a' }, { label: 'Peach', value: '#fed7aa' }, { label: 'Salmon', value: '#fecaca' },
  { label: 'Blush', value: '#fecdd3' }, { label: 'Pink', value: '#fbcfe8' }, { label: 'Orchid', value: '#f5d0fe' }, { label: 'Lilac', value: '#e9d5ff' },
  { label: 'Lavender', value: '#ddd6fe' }, { label: 'Periwinkle', value: '#c7d2fe' }, { label: 'Blue', value: '#bfdbfe' }, { label: 'Sky', value: '#bae6fd' },
  { label: 'Aqua', value: '#a5f3fc' }, { label: 'Teal', value: '#99f6e4' }, { label: 'Mint', value: '#a7f3d0' }, { label: 'Green', value: '#bbf7d0' },
  { label: 'Lime', value: '#d9f99d' }, { label: 'Cream', value: '#fef9c3' }, { label: 'Light grey', value: '#e5e7eb' }, { label: 'Grey', value: '#d1d5db' },
  { label: 'Strong gold', value: '#fbbf24' }, { label: 'Strong red', value: '#f87171' }, { label: 'Strong blue', value: '#60a5fa' }, { label: 'Strong green', value: '#34d399' },
]
// whole note area (kept light so text stays readable; a few dark ones switch the text to white)
const AREA_COLORS = [
  { label: 'Cream', value: '#fffbeb' }, { label: 'Rose', value: '#fef2f2' }, { label: 'Blush', value: '#fff1f2' }, { label: 'Pink', value: '#fdf2f8' },
  { label: 'Lilac', value: '#faf5ff' }, { label: 'Violet', value: '#f5f3ff' }, { label: 'Indigo', value: '#eef2ff' }, { label: 'Blue', value: '#eff6ff' },
  { label: 'Sky', value: '#f0f9ff' }, { label: 'Cyan', value: '#ecfeff' }, { label: 'Teal', value: '#f0fdfa' }, { label: 'Mint', value: '#ecfdf5' },
  { label: 'Lime', value: '#f7fee7' }, { label: 'Lemon', value: '#fefce8' }, { label: 'Snow', value: '#f8fafc' }, { label: 'Grey', value: '#f3f4f6' },
  { label: 'Slate (dark)', value: '#1f2937' }, { label: 'Night (dark)', value: '#0f172a' }, { label: 'Navy (dark)', value: '#1e3a8a' }, { label: 'Forest (dark)', value: '#14532d' },
]

function loadRecent() {
  try { return JSON.parse(localStorage.getItem('prep-rt-recent') || '[]') } catch { return [] }
}
function saveRecent(color) {
  try {
    const next = [color, ...loadRecent().filter((c) => c !== color)].slice(0, 8)
    localStorage.setItem('prep-rt-recent', JSON.stringify(next))
  } catch { /* ignore */ }
}

// Colour popover: a grid of ready colours, your recent colours, and a "pick any colour" box.
function ColorPopover({ title, colors, noneLabel, align = 'left', onPick }) {
  const [custom, setCustom] = useState('#2563eb')
  const [recent, setRecent] = useState(loadRecent)
  const pick = (value) => { if (value) { saveRecent(value); setRecent(loadRecent()) } onPick(value) }
  const sw = 'w-[22px] h-[22px] rounded-md border border-black/15 hover:scale-110 transition'
  return (
    <div
      className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} top-full mt-1 z-30 w-[244px] p-2.5 bg-surface border border-line rounded-xl shadow-xl`}
      onMouseDown={(e) => { if (e.target.tagName !== 'INPUT') e.preventDefault() }}
    >
      <div className="font-mono text-[10.5px] uppercase tracking-wide text-muted mb-1.5">{title}</div>
      <div className="grid grid-cols-8 gap-1.5">
        {colors.map((c) => (
          <button key={c.value} type="button" title={c.label} aria-label={`${title} ${c.label}`} className={sw} style={{ background: c.value }} onClick={() => pick(c.value)} />
        ))}
      </div>
      {recent.length > 0 && (
        <>
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-muted mt-2.5 mb-1.5">Recent</div>
          <div className="grid grid-cols-8 gap-1.5">
            {recent.map((c) => <button key={c} type="button" title={c} aria-label={`Recent colour ${c}`} className={sw} style={{ background: c }} onClick={() => pick(c)} />)}
          </div>
        </>
      )}
      <div className="font-mono text-[10.5px] uppercase tracking-wide text-muted mt-2.5 mb-1.5">Any colour</div>
      <div className="flex items-center gap-2">
        <input type="color" value={custom} onChange={(e) => setCustom(e.target.value)} className="w-9 h-7 p-0 border border-line rounded cursor-pointer bg-transparent" aria-label="Pick any colour" />
        <span className="font-mono text-[11px] text-muted flex-1">{custom}</span>
        <button type="button" className="text-xs font-mono px-2.5 py-1 rounded-md bg-accent text-white hover:opacity-90" onClick={() => pick(custom)}>Apply</button>
      </div>
      <button type="button" className="mt-2 w-full text-xs font-mono px-2 py-1.5 rounded-md border border-line text-muted hover:text-ink hover:bg-surface-alt" onClick={() => onPick(null)}>{noneLabel}</button>
    </div>
  )
}

const UL_SAMPLE = { disc: '•', circle: '○', square: '▪', dash: '–', arrow: '➜', check: '✓', star: '★', diamond: '◆' }
const OL_SAMPLE = { decimal: '1.', 'lower-alpha': 'a.', 'upper-alpha': 'A.', 'lower-roman': 'i.', 'upper-roman': 'I.' }

// Menu of bullet and number styles.
function ListStylePopover({ onPick }) {
  const cell = 'h-8 min-w-8 px-2 rounded-md border border-line bg-surface text-[14px] hover:bg-accent hover:text-white hover:border-accent transition'
  return (
    <div className="absolute left-0 top-full mt-1 z-30 w-[236px] p-2.5 bg-surface border border-line rounded-xl shadow-xl" onMouseDown={(e) => e.preventDefault()}>
      <div className="font-mono text-[10.5px] uppercase tracking-wide text-muted mb-1.5">Bullet style</div>
      <div className="flex flex-wrap gap-1.5">
        {UL_STYLES.map((k) => <button key={k} type="button" className={cell} title={k} aria-label={`Bullet style ${k}`} onClick={() => onPick(k, false)}>{UL_SAMPLE[k]}</button>)}
      </div>
      <div className="font-mono text-[10.5px] uppercase tracking-wide text-muted mt-2.5 mb-1.5">Number style</div>
      <div className="flex flex-wrap gap-1.5">
        {OL_STYLES.map((k) => <button key={k} type="button" className={`${cell} font-mono text-[12px]`} title={k} aria-label={`Number style ${k}`} onClick={() => onPick(k, true)}>{OL_SAMPLE[k]}</button>)}
      </div>
      <p className="text-[11px] text-muted mt-2.5 leading-snug">Tip: <b>Tab</b> inside a list makes a sub-bullet (<b>Shift+Tab</b> goes back). Outside a list, Tab just adds spaces.</p>
    </div>
  )
}

// execCommand is old but is still the one thing every browser supports for this, and needs no extra libraries.
function exec(cmd, value = null) {
  document.execCommand(cmd, false, value)
}
function execStyled(cmd, value) {
  document.execCommand('styleWithCSS', false, true) // colours need <span style>, not <font>
  document.execCommand(cmd, false, value)
  document.execCommand('styleWithCSS', false, false)
}

// A text block with formatting: bold / italic / underline, 3 heading sizes, bullet + numbered lists,
// quote, divider, text colour and highlight. The toolbar shows up while you are writing in the block.
//   text      stored text (plain text from before, or formatted text starting with RT_MARK)
//   onChange  (storedText) => void
export default function RichTextBlock({ text, placeholder, autoFocus, onChange, onPaste, padRight }) {
  const wrapRef = useRef(null)
  const editorRef = useRef(null)
  const [focused, setFocused] = useState(false)
  const [empty, setEmpty] = useState(!hasContent(text))
  const [active, setActive] = useState({})
  const [popup, setPopup] = useState(null) // 'color' | 'highlight' | 'area' | null
  const [bg, setBg] = useState(() => richBg(text)) // colour of the whole note area
  const bgRef = useRef(bg)
  const savedRange = useRef(null) // the selection, remembered while a colour popover is open

  // Fill the editor once. After that the browser owns the content (re-writing it would move your cursor).
  useLayoutEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = toEditorHtml(text)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (autoFocus && editorRef.current) editorRef.current.focus()
  }, [autoFocus])

  const emit = useCallback(() => {
    const el = editorRef.current
    if (!el) return
    const stored = fromEditorHtml(el.innerHTML, bgRef.current)
    setEmpty(!hasContent(stored))
    onChange(hasContent(stored) ? stored : rtMark(bgRef.current))
  }, [onChange])

  const refreshActive = useCallback(() => {
    const q = (c) => { try { return document.queryCommandState(c) } catch { return false } }
    let block = ''
    try { block = String(document.queryCommandValue('formatBlock') || '').toLowerCase().replace(/[<>]/g, '') } catch { /* ignore */ }
    setActive({
      bold: q('bold'), italic: q('italic'), underline: q('underline'), strike: q('strikeThrough'),
      ul: q('insertUnorderedList'), ol: q('insertOrderedList'),
      h1: block === 'h1', h2: block === 'h2', h3: block === 'h3', quote: block === 'blockquote',
    })
  }, [])

  // keep the toolbar buttons in sync with the caret
  useEffect(() => {
    if (!focused) return undefined
    const onSel = () => {
      const sel = window.getSelection()
      if (sel?.anchorNode && editorRef.current?.contains(sel.anchorNode)) {
        refreshActive()
        if (sel.rangeCount) savedRange.current = sel.getRangeAt(0).cloneRange()
      }
    }
    document.addEventListener('selectionchange', onSel)
    return () => document.removeEventListener('selectionchange', onSel)
  }, [focused, refreshActive])

  function run(fn) {
    editorRef.current?.focus()
    // the colour box steals the selection, so put it back before applying a colour
    if (savedRange.current) {
      const sel = window.getSelection()
      sel.removeAllRanges()
      sel.addRange(savedRange.current)
    }
    fn()
    emit()
    refreshActive()
    setPopup(null)
  }

  function setAreaColor(value) {
    bgRef.current = value
    setBg(value)
    setPopup(null)
    emit()
  }

  // closest <ul>/<ol> around the caret (null when not in a list)
  const currentList = () => {
    let n = window.getSelection()?.anchorNode
    while (n && n !== editorRef.current) {
      if (n.nodeType === 1 && (n.tagName === 'UL' || n.tagName === 'OL')) return n
      n = n.parentNode
    }
    return null
  }

  // choose a bullet / number style for the list the caret is in (starts a list first when there is none)
  function applyListStyle(style, ordered) {
    run(() => {
      let list = currentList()
      if (!list || (list.tagName === 'OL') !== ordered) {
        exec(ordered ? 'insertOrderedList' : 'insertUnorderedList')
        list = currentList()
      }
      if (list) list.setAttribute('data-ls', style)
    })
  }

  const toggleBlock = (tag) => run(() => {
    const current = String(document.queryCommandValue('formatBlock') || '').toLowerCase().replace(/[<>]/g, '')
    exec('formatBlock', current === tag ? 'div' : tag)
    if (tag === 'blockquote') markQuote()
  })

  // a real quote gets data-q so it is told apart from a plain indent (indents are drawn as simple spacing, quotes get the bar)
  function markQuote() {
    let n = window.getSelection()?.anchorNode
    while (n && n !== editorRef.current) {
      if (n.nodeType === 1 && n.tagName === 'BLOCKQUOTE') { n.setAttribute('data-q', '1'); return }
      n = n.parentNode
    }
  }

  // Tab / Shift+Tab: sub-bullet inside a list, plain spaces everywhere else (never a quote bar)
  function indentAction(out) {
    if (currentList()) { exec(out ? 'outdent' : 'indent'); return }
    if (!out) { exec('insertText', '\u00a0\u00a0\u00a0\u00a0'); return }
    const sel = window.getSelection()
    if (!sel?.isCollapsed || sel.anchorNode?.nodeType !== 3) return
    const before = sel.anchorNode.nodeValue.slice(0, sel.anchorOffset).match(/[\u00a0 ]{1,4}$/)
    if (before) { for (let i = 0; i < before[0].length; i++) exec('delete'); return }
    const after = sel.anchorNode.nodeValue.slice(sel.anchorOffset).match(/^[\u00a0 ]{1,4}/) // caret at the start of an indented line
    if (after) for (let i = 0; i < after[0].length; i++) exec('forwardDelete')
  }

  // "# " / "## " / "### " -> heading, "- " or "* " -> bullet list, "1. " -> numbered list, "> " -> quote
  function handleKeyDown(e) {
    // Tab inside a list = sub-bullet, Shift+Tab = back out
    if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault()
      indentAction(e.shiftKey)
      emit()
      refreshActive()
      return
    }
    if (e.key !== ' ' || e.ctrlKey || e.metaKey || e.altKey) return
    const sel = window.getSelection()
    if (!sel || !sel.isCollapsed || !sel.anchorNode || !editorRef.current?.contains(sel.anchorNode)) return
    let block = sel.anchorNode.nodeType === 3 ? sel.anchorNode.parentNode : sel.anchorNode
    while (block && block !== editorRef.current && !/^(DIV|P|LI|H1|H2|H3|BLOCKQUOTE)$/.test(block.tagName)) block = block.parentNode
    if (!block) return
    const r = document.createRange()
    r.selectNodeContents(block)
    r.setEnd(sel.anchorNode, sel.anchorOffset)
    const typed = r.toString()
    const apply = (cmd, val) => {
      e.preventDefault()
      if (cmd === 'formatBlock') {
        // format first (the marker text keeps the caret inside the new block), then remove the marker characters
        exec(cmd, val)
        for (let i = 0; i < typed.length; i++) exec('delete')
      } else {
        // lists: take the marker out first, but keep the line alive (an empty line needs a <br>) so the list lands on this line
        if (block === editorRef.current) { exec('formatBlock', 'div'); block = window.getSelection().anchorNode; while (block && block.nodeType !== 1) block = block.parentNode }
        const r2 = document.createRange()
        r2.selectNodeContents(block)
        r2.setEnd(window.getSelection().anchorNode, window.getSelection().anchorOffset)
        r2.deleteContents()
        if (!block.textContent) block.innerHTML = '<br>'
        const c = document.createRange()
        c.setStart(block, 0)
        c.collapse(true)
        window.getSelection().removeAllRanges()
        window.getSelection().addRange(c)
        exec(cmd, val)
      }
      emit()
      refreshActive()
    }
    if (typed === '#') apply('formatBlock', 'h1')
    else if (typed === '##') apply('formatBlock', 'h2')
    else if (typed === '###') apply('formatBlock', 'h3')
    else if (typed === '-' || typed === '*') apply('insertUnorderedList')
    else if (typed === '1.') apply('insertOrderedList')
    else if (typed === '>') apply('formatBlock', 'blockquote')
  }

  // Pictures go to the note (handled by the parent); text is pasted as plain text so notes never inherit messy styles.
  function handlePaste(e) {
    onPaste?.(e)
    if (e.defaultPrevented) return
    const plain = e.clipboardData?.getData('text/plain')
    if (plain == null) return
    e.preventDefault()
    exec('insertText', plain)
  }

  const btn = (isOn) =>
    `p-1.5 rounded-md transition ${isOn ? 'bg-accent text-white' : 'text-muted hover:text-ink hover:bg-surface-alt'}`
  // mouse-down must not steal the text selection from the editor
  const keep = (e) => e.preventDefault()

  const Tool = ({ icon: Icon, label, on, onClick }) => (
    <button type="button" onMouseDown={keep} onClick={onClick} className={btn(on)} title={label} aria-label={label} aria-pressed={!!on}>
      <Icon size={15} />
    </button>
  )
  const Sep = () => <span className="w-px h-5 bg-line mx-0.5" />

  return (
    <div
      ref={wrapRef}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!document.hasFocus()) return // the browser's own colour dialog took focus — keep the toolbar open
        if (!wrapRef.current?.contains(e.relatedTarget)) { setFocused(false); setPopup(null) }
      }}
    >
      {focused && (
        <div className="sticky top-16 md:top-2 z-20 flex items-center flex-wrap gap-0.5 mb-1 px-1 py-0.5 rounded-lg border border-line bg-surface shadow-md" role="toolbar" aria-label="Text formatting">
          <Tool icon={Heading1} label="Big heading  (type # then space)" on={active.h1} onClick={() => toggleBlock('h1')} />
          <Tool icon={Heading2} label="Heading  (## then space)" on={active.h2} onClick={() => toggleBlock('h2')} />
          <Tool icon={Heading3} label="Small heading  (### then space)" on={active.h3} onClick={() => toggleBlock('h3')} />
          <Sep />
          <Tool icon={Bold} label="Bold  (Ctrl+B)" on={active.bold} onClick={() => run(() => exec('bold'))} />
          <Tool icon={Italic} label="Italic  (Ctrl+I)" on={active.italic} onClick={() => run(() => exec('italic'))} />
          <Tool icon={Underline} label="Underline  (Ctrl+U)" on={active.underline} onClick={() => run(() => exec('underline'))} />
          <Tool icon={Strikethrough} label="Strikethrough" on={active.strike} onClick={() => run(() => exec('strikeThrough'))} />
          <Sep />
          <Tool icon={List} label="Bullet points  (- then space)" on={active.ul} onClick={() => run(() => exec('insertUnorderedList'))} />
          <Tool icon={ListOrdered} label="Numbered list  (1. then space)" on={active.ol} onClick={() => run(() => exec('insertOrderedList'))} />
          <div className="relative">
            <Tool icon={ListTree} label="Bullet and number styles" on={popup === 'liststyle'} onClick={() => setPopup(popup === 'liststyle' ? null : 'liststyle')} />
            {popup === 'liststyle' && <ListStylePopover onPick={applyListStyle} />}
          </div>
          <Tool icon={IndentIncrease} label="Indent  (Tab)" onClick={() => run(() => indentAction(false))} />
          <Tool icon={IndentDecrease} label="Un-indent  (Shift+Tab)" onClick={() => run(() => indentAction(true))} />
          <Tool icon={Quote} label="Quote  (> then space)" on={active.quote} onClick={() => toggleBlock('blockquote')} />
          <Tool icon={Minus} label="Divider line" onClick={() => run(() => exec('insertHorizontalRule'))} />
          <Sep />
          <div className="relative">
            <Tool icon={Palette} label="Text colour" on={popup === 'color'} onClick={() => setPopup(popup === 'color' ? null : 'color')} />
            {popup === 'color' && (
              <ColorPopover
                title="Text colour"
                colors={TEXT_COLORS}
                noneLabel="Reset to default colour"
                onPick={(v) => run(() => (v ? execStyled('foreColor', v) : exec('removeFormat')))}
              />
            )}
          </div>
          <div className="relative">
            <Tool icon={Highlighter} label="Highlight (colour behind the words)" on={popup === 'highlight'} onClick={() => setPopup(popup === 'highlight' ? null : 'highlight')} />
            {popup === 'highlight' && (
              <ColorPopover
                title="Highlight colour"
                colors={HIGHLIGHTS}
                noneLabel="Remove highlight"
                onPick={(v) => run(() => execStyled('hiliteColor', v || 'transparent'))}
              />
            )}
          </div>
          <div className="relative">
            <Tool icon={PaintBucket} label="Note background colour (the whole text area)" on={popup === 'area' || !!bg} onClick={() => setPopup(popup === 'area' ? null : 'area')} />
            {popup === 'area' && (
              <ColorPopover
                title="Note background"
                colors={AREA_COLORS}
                noneLabel="No background"
                align="right"
                onPick={(v) => setAreaColor(v)}
              />
            )}
          </div>
          <Tool icon={RemoveFormatting} label="Clear formatting" onClick={() => run(() => { exec('removeFormat'); exec('formatBlock', 'div') })} />
        </div>
      )}

      <div
        className={`relative rounded-lg border transition ${bg ? '' : 'bg-bg'} ${focused ? 'border-accent' : 'border-line'}`}
        style={bg ? { background: bg, color: isDarkColor(bg) ? '#f8fafc' : undefined } : undefined}
      >
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-label="Note text"
          spellCheck
          data-placeholder={placeholder}
          data-empty={empty ? 'true' : 'false'}
          className={`rich-edit text-[13px] ${bg && isDarkColor(bg) ? 'text-inherit' : 'text-ink'} px-2.5 py-2 focus:outline-none ${padRight ? 'pr-8' : ''}`}
          onInput={emit}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
        />
      </div>
    </div>
  )
}
