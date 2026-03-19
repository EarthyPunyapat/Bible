import React from 'react'

export default function ChapterList({ book, onSelectChapter, onBack }) {
  const chapters = Array.from({ length: book.chapters }, (_, i) => i + 1)

  return (
    <div className="screen">
      <header className="screen-header">
        <button className="back-btn" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Books
        </button>
        <h1 className="screen-title">{book.name}</h1>
      </header>
      <div className="chapter-grid">
        {chapters.map(ch => (
          <button
            key={ch}
            className="chapter-item"
            onClick={() => onSelectChapter(ch)}
          >
            {ch}
          </button>
        ))}
      </div>
    </div>
  )
}
