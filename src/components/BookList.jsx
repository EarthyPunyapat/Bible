import React, { useState } from 'react'
import { OLD_TESTAMENT, NEW_TESTAMENT } from '../data/books'

export default function BookList({ onSelectBook }) {
  const [tab, setTab] = useState('OT')
  const books = tab === 'OT' ? OLD_TESTAMENT : NEW_TESTAMENT

  return (
    <div className="screen">
      <header className="screen-header">
        <h1 className="screen-title">Bible</h1>
        <div className="testament-tabs">
          <button
            className={`testament-tab ${tab === 'OT' ? 'active' : ''}`}
            onClick={() => setTab('OT')}
          >
            Old Testament
          </button>
          <button
            className={`testament-tab ${tab === 'NT' ? 'active' : ''}`}
            onClick={() => setTab('NT')}
          >
            New Testament
          </button>
        </div>
      </header>
      <div className="book-list">
        {books.map(book => (
          <button
            key={book.id}
            className="book-item"
            onClick={() => onSelectBook(book)}
          >
            <span className="book-abbr">{book.abbr}</span>
            <span className="book-name">{book.name}</span>
            <span className="book-chapters">{book.chapters} ch</span>
          </button>
        ))}
      </div>
    </div>
  )
}
