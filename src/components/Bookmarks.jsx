import React, { useState } from 'react'
import { BOOKS } from '../data/books'

export default function Bookmarks({ bookmarks, onNavigate, onRemove }) {
  const [confirmDelete, setConfirmDelete] = useState(null)

  if (bookmarks.length === 0) {
    return (
      <div className="screen">
        <header className="screen-header">
          <h1 className="screen-title">Bookmarks</h1>
        </header>
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="56" height="56">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <p>No bookmarks yet.</p>
          <p className="hint">Tap a verse while reading, then tap <strong>Bookmark</strong>.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="screen">
      <header className="screen-header">
        <h1 className="screen-title">Bookmarks</h1>
        <span className="badge">{bookmarks.length}</span>
      </header>
      <div className="list">
        {bookmarks.map(bm => (
          <div key={bm.key} className="list-item">
            <button
              className="list-item-content"
              onClick={() => {
                const book = BOOKS.find(b => b.name === bm.bookName)
                if (book) onNavigate(book, bm.chapter, bm.verse)
              }}
            >
              <span className="list-item-ref">{bm.bookName} {bm.chapter}:{bm.verse}</span>
              <span className="list-item-text">{bm.text}</span>
            </button>
            {confirmDelete === bm.key ? (
              <div className="delete-confirm">
                <button className="del-cancel" onClick={() => setConfirmDelete(null)}>Keep</button>
                <button className="del-confirm" onClick={() => { onRemove(bm.key); setConfirmDelete(null) }}>Remove</button>
              </div>
            ) : (
              <button className="remove-btn" onClick={() => setConfirmDelete(bm.key)} aria-label="Remove bookmark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14H6L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4h6v2" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
