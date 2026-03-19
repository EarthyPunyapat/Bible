import React, { useState } from 'react'
import { BOOKS } from '../data/books'

export default function Notes({ notes, onNavigate, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(null)

  // notes is an object: { "genesis_1_3": "my note text", ... }
  const entries = Object.entries(notes).filter(([, text]) => text && text.trim())

  function parseKey(key) {
    // key format: bookApiName_chapter_verse
    // bookApiName may contain + for multi-word books like "1+samuel"
    const parts = key.split('_')
    const verse = parseInt(parts.pop(), 10)
    const chapter = parseInt(parts.pop(), 10)
    const apiName = parts.join('_')
    const book = BOOKS.find(b => b.apiName === apiName)
    return { book, chapter, verse }
  }

  if (entries.length === 0) {
    return (
      <div className="screen">
        <header className="screen-header">
          <h1 className="screen-title">Notes</h1>
        </header>
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="56" height="56">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          <p>No notes yet.</p>
          <p className="hint">Tap a verse while reading, then tap <strong>Note</strong>.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="screen">
      <header className="screen-header">
        <h1 className="screen-title">Notes</h1>
        <span className="badge">{entries.length}</span>
      </header>
      <div className="list">
        {entries.map(([key, text]) => {
          const { book, chapter, verse } = parseKey(key)
          if (!book) return null
          return (
            <div key={key} className="list-item notes-item">
              <button
                className="list-item-content"
                onClick={() => onNavigate(book, chapter, verse)}
              >
                <span className="list-item-ref">{book.name} {chapter}:{verse}</span>
                <span className="list-item-text note-body">{text}</span>
              </button>
              {confirmDelete === key ? (
                <div className="delete-confirm">
                  <button className="del-cancel" onClick={() => setConfirmDelete(null)}>Keep</button>
                  <button className="del-confirm" onClick={() => { onDelete(key); setConfirmDelete(null) }}>Delete</button>
                </div>
              ) : (
                <button className="remove-btn" onClick={() => setConfirmDelete(key)} aria-label="Delete note">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v6M14 11v6" />
                    <path d="M9 6V4h6v2" />
                  </svg>
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
