import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Bold, Italic, Underline, Strikethrough, Highlighter, Palette, Heading1, Heading2, Heading3,
  List, ListOrdered, Quote, Minus, RemoveFormatting,
} from 'lucide-react'
import { RT_MARK, fromEditorHtml, hasContent, toEditorHtml } from '../../utils/richText.js'

const TEXT_COLORS = [
  { label: 'Default', value: null },
  { label: 'Red', value: '#dc2626' },
  { label: 'Orange', value: '#d97706' },
  { label: 'Green', value: '#16a34a' },
  { label: 'Blue', value: '#2563eb' },
  { label: 'Purple', value: '#9333ea' },
]
const HIGHLIGHTS = [
  { label: 'Yellow', value: '#fde68a' },
  { label: 'Green', value: '#bbf7d0' },
  { label: 'Pink', value: '#fbcfe8' },
  { label: 'Blue', value: '#bfdbfe' },
  { label: 'None', value: null },
]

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
  const [popup, setPopup] = useState(null) // 'color' | 'highlight' | null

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
    const stored = fromEditorHtml(el.innerHTML)
    setEmpty(!hasContent(stored))
    onChange(hasContent(stored) ? stored : RT_MARK)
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
      if (sel?.anchorNode && editorRef.current?.contains(sel.anchorNode)) refreshActive()
    }
    document.addEventListener('selectionchange', onSel)
    return () => document.removeEventListener('selectionchange', onSel)
  }, [focused, refreshActive])

  function run(fn) {
    editorRef.current?.focus()
    fn()
    emit()
    refreshActive()
    setPopup(null)
  }

  const toggleBlock = (tag) => run(() => {
    const current = String(document.queryCommandValue('formatBlock') || '').toLowerCase().replace(/[<>]/g, '')
    exec('formatBlock', current === tag ? 'div' : tag)
  })

  // "# " / "## " / "### " -> heading, "- " or "* " -> bullet list, "1. " -> numbered list, "> " -> quote
  function handleKeyDown(e) {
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
        if (!wrapRef.current?.contains(e.relatedTarget)) { setFocused(false); setPopup(null) }
      }}
    >
      {focused && (
        <div className="flex items-center flex-wrap gap-0.5 mb-1 px-1 py-0.5 rounded-lg border border-line bg-surface shadow-sm relative z-10" role="toolbar" aria-label="Text formatting">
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
          <Tool icon={Quote} label="Quote  (> then space)" on={active.quote} onClick={() => toggleBlock('blockquote')} />
          <Tool icon={Minus} label="Divider line" onClick={() => run(() => exec('insertHorizontalRule'))} />
          <Sep />
          <div className="relative">
            <Tool icon={Palette} label="Text colour" on={popup === 'color'} onClick={() => setPopup(popup === 'color' ? null : 'color')} />
            {popup === 'color' && (
              <div className="absolute left-0 top-full mt-1 z-20 flex gap-1.5 p-2 bg-surface border border-line rounded-lg shadow-lg" onMouseDown={keep}>
                {TEXT_COLORS.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    title={c.label}
                    aria-label={`Text colour ${c.label}`}
                    onClick={() => run(() => (c.value ? execStyled('foreColor', c.value) : exec('removeFormat')))}
                    className="w-5 h-5 rounded-full border border-line"
                    style={{ background: c.value || 'linear-gradient(135deg,#fff 48%,#182420 50%)' }}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="relative">
            <Tool icon={Highlighter} label="Highlight" on={popup === 'highlight'} onClick={() => setPopup(popup === 'highlight' ? null : 'highlight')} />
            {popup === 'highlight' && (
              <div className="absolute left-0 top-full mt-1 z-20 flex gap-1.5 p-2 bg-surface border border-line rounded-lg shadow-lg" onMouseDown={keep}>
                {HIGHLIGHTS.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    title={c.label}
                    aria-label={`Highlight ${c.label}`}
                    onClick={() => run(() => execStyled('hiliteColor', c.value || 'transparent'))}
                    className="w-5 h-5 rounded border border-line"
                    style={{ background: c.value || 'linear-gradient(135deg,#fff 48%,#dc2626 50%)' }}
                  />
                ))}
              </div>
            )}
          </div>
          <Tool icon={RemoveFormatting} label="Clear formatting" onClick={() => run(() => { exec('removeFormat'); exec('formatBlock', 'div') })} />
        </div>
      )}

      <div className={`relative rounded-lg border bg-bg transition ${focused ? 'border-accent' : 'border-line'}`}>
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
          className={`rich-edit text-[13px] text-ink px-2.5 py-2 focus:outline-none ${padRight ? 'pr-8' : ''}`}
          onInput={emit}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
        />
      </div>
    </div>
  )
}
