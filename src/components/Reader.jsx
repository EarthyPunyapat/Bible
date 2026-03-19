import React, { useState, useEffect, useRef } from 'react'
import { useBible } from '../hooks/useBible'
import { BOOKS } from '../data/books'

const HIGHLIGHT_COLORS = [
  { id: 'yellow', label: 'Yellow', color: 'var(--hl-yellow)' },
  { id: 'green', label: 'Green', color: 'var(--hl-green)' },
  { id: 'blue', label: 'Blue', color: 'var(--hl-blue)' },
  { id: 'pink', label: 'Pink', color: 'var(--hl-pink)' },
]

export default function Reader({ book, chapter, onBack, onNavigate, highlights, bookmarks, notes, onHighlight, onBookmark, onNote }) {
  const { fetchChapter, loading, error } = useBible()
  const [verses, setVerses] = useState([])
  const [selectedVerse, setSelectedVerse] = useState(null)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showNoteInput, setShowNoteInput] = useState(false)
  const [noteText, setNoteText] = useState('')
  const actionBarRef = useRef(null)

  const bookIndex = BOOKS.findIndex(b => b.id === book.id)
  const prevBook = bookIndex > 0 ? BOOKS[bookIndex - 1] : null
  const nextBook = bookIndex < BOOKS.length - 1 ? BOOKS[bookIndex + 1] : null

  useEffect(() => {
    setSelectedVerse(null)
    setShowColorPicker(false)
    setShowNoteInput(false)
    fetchChapter(book, chapter).then(data => {
      if (data) setVerses(data.verses)
    })
  }, [book, chapter])

  function verseKey(verse) {
    return `${book.apiName}_${chapter}_${verse}`
  }

  function handleVerseClick(verse) {
    if (selectedVerse === verse) {
      setSelectedVerse(null)
      setShowColorPicker(false)
      setShowNoteInput(false)
    } else {
      setSelectedVerse(verse)
      setShowColorPicker(false)
      setShowNoteInput(false)
    }
  }

  function handleBookmark() {
    const v = verses.find(v => v.verse === selectedVerse)
    if (!v) return
    onBookmark({
      key: verseKey(selectedVerse),
      bookName: book.name,
      bookApiName: book.apiName,
      chapter,
      verse: selectedVerse,
      text: v.text,
    })
    setSelectedVerse(null)
  }

  function handleHighlight(colorId) {
    onHighlight(verseKey(selectedVerse), colorId)
    setShowColorPicker(false)
    setSelectedVerse(null)
  }

  function handleAddNote() {
    const existing = notes[verseKey(selectedVerse)] || ''
    setNoteText(existing)
    setShowNoteInput(true)
  }

  function handleSaveNote() {
    onNote(verseKey(selectedVerse), noteText)
    setShowNoteInput(false)
    setSelectedVerse(null)
    setNoteText('')
  }

  function handleCopy() {
    const v = verses.find(v => v.verse === selectedVerse)
    if (!v) return
    const text = `${book.name} ${chapter}:${selectedVerse} — ${v.text}`
    navigator.clipboard.writeText(text).catch(() => {})
    setSelectedVerse(null)
  }

  function goToPrev() {
    if (chapter > 1) {
      onNavigate(book, chapter - 1)
    } else if (prevBook) {
      onNavigate(prevBook, prevBook.chapters)
    }
  }

  function goToNext() {
    if (chapter < book.chapters) {
      onNavigate(book, chapter + 1)
    } else if (nextBook) {
      onNavigate(nextBook, 1)
    }
  }

  const canGoPrev = chapter > 1 || prevBook
  const canGoNext = chapter < book.chapters || nextBook

  return (
    <div className="screen reader-screen" onClick={e => {
      if (!e.target.closest('.verse-row') && !e.target.closest('.action-bar')) {
        setSelectedVerse(null)
        setShowColorPicker(false)
        setShowNoteInput(false)
      }
    }}>
      <header className="screen-header reader-header">
        <button className="back-btn" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div className="reader-title">
          <span className="reader-book">{book.name}</span>
          <span className="reader-chapter">Chapter {chapter}</span>
        </div>
        <div className="reader-nav-btns">
          <button className="nav-arrow" onClick={goToPrev} disabled={!canGoPrev}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="nav-arrow" onClick={goToNext} disabled={!canGoNext}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </header>

      <div className="reader-content">
        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>Loading...</p>
          </div>
        )}
        {error && <p className="error-msg">{error}</p>}
        {!loading && verses.map(v => {
          const key = verseKey(v.verse)
          const highlight = highlights[key]
          const hasNote = !!notes[key]
          const isBookmarked = bookmarks.some(b => b.key === key)
          const isSelected = selectedVerse === v.verse

          return (
            <div
              key={v.verse}
              className={`verse-row ${isSelected ? 'selected' : ''}`}
              style={highlight ? { backgroundColor: `var(--hl-${highlight})` } : {}}
              onClick={() => handleVerseClick(v.verse)}
            >
              <span className="verse-num">{v.verse}</span>
              <span className="verse-text">{v.text}</span>
              <span className="verse-indicators">
                {isBookmarked && <span className="indicator bookmark-dot" />}
                {hasNote && <span className="indicator note-dot" />}
              </span>
            </div>
          )
        })}

        {!loading && !error && verses.length > 0 && (
          <div className="chapter-footer">
            <button className="footer-nav-btn" onClick={goToPrev} disabled={!canGoPrev}>
              {chapter > 1 ? `${book.name} ${chapter - 1}` : prevBook ? `${prevBook.name} ${prevBook.chapters}` : ''}
            </button>
            <button className="footer-nav-btn" onClick={goToNext} disabled={!canGoNext}>
              {chapter < book.chapters ? `${book.name} ${chapter + 1}` : nextBook ? `${nextBook.name} 1` : ''}
            </button>
          </div>
        )}
      </div>

      {selectedVerse !== null && !showNoteInput && (
        <div className="action-bar" ref={actionBarRef}>
          {!showColorPicker ? (
            <div className="action-buttons">
              <button className="action-btn" onClick={handleBookmark}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
                Bookmark
              </button>
              <button className="action-btn" onClick={() => setShowColorPicker(true)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.55 0 1-.45 1-1 0-.28-.1-.53-.26-.73-.17-.2-.24-.42-.24-.65 0-.55.45-1 1-1h1.18c3.07 0 5.32-2.5 5.32-5.5C20.02 5.66 16.41 2 12 2z" />
                  <circle cx="6.5" cy="11.5" r="1.5" fill="currentColor" />
                  <circle cx="9.5" cy="7.5" r="1.5" fill="currentColor" />
                  <circle cx="14.5" cy="7.5" r="1.5" fill="currentColor" />
                  <circle cx="17.5" cy="11.5" r="1.5" fill="currentColor" />
                </svg>
                Highlight
              </button>
              <button className="action-btn" onClick={handleAddNote}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Note
              </button>
              <button className="action-btn" onClick={handleCopy}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </button>
            </div>
          ) : (
            <div className="color-picker">
              <span className="color-label">Pick a highlight color:</span>
              <div className="color-options">
                {HIGHLIGHT_COLORS.map(c => (
                  <button
                    key={c.id}
                    className="color-swatch"
                    style={{ backgroundColor: c.color }}
                    title={c.label}
                    onClick={() => handleHighlight(c.id)}
                  />
                ))}
                <button className="color-swatch clear-swatch" onClick={() => handleHighlight(null)} title="Remove">
                  ✕
                </button>
              </div>
              <button className="action-btn cancel-btn" onClick={() => setShowColorPicker(false)}>Cancel</button>
            </div>
          )}
        </div>
      )}

      {showNoteInput && (
        <div className="note-input-bar">
          <p className="note-ref">{book.name} {chapter}:{selectedVerse}</p>
          <textarea
            className="note-textarea"
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            placeholder="Write your note here..."
            autoFocus
            rows={4}
          />
          <div className="note-actions">
            <button className="note-btn cancel" onClick={() => { setShowNoteInput(false); setSelectedVerse(null) }}>Cancel</button>
            <button className="note-btn save" onClick={handleSaveNote}>Save</button>
          </div>
        </div>
      )}
    </div>
  )
}
