import React, { useState, useRef } from 'react'
import { useBible } from '../hooks/useBible'
import { BOOKS, findBook } from '../data/books'

// Try to parse a Bible reference like "John 3:16" or "Gen 1" or "Psalm 23"
function parseReference(query) {
  // Match patterns: "Book Chapter:Verse", "Book Chapter"
  const match = query.trim().match(/^(.+?)\s+(\d+)(?::(\d+))?$/)
  if (!match) return null

  const bookQuery = match[1].trim()
  const chapter = parseInt(match[2], 10)
  const verse = match[3] ? parseInt(match[3], 10) : null

  // Try to find book by name or abbreviation
  const q = bookQuery.toLowerCase()
  const book = BOOKS.find(
    b =>
      b.name.toLowerCase() === q ||
      b.abbr.toLowerCase() === q ||
      b.name.toLowerCase().startsWith(q) ||
      b.apiName.replace(/\+/g, ' ') === q
  )

  if (!book || chapter < 1 || chapter > book.chapters) return null
  return { book, chapter, verse }
}

export default function Search({ onNavigateToVerse }) {
  const { searchCached } = useBible()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searched, setSearched] = useState(false)
  const [refResult, setRefResult] = useState(null)
  const inputRef = useRef(null)

  function handleSearch(e) {
    e.preventDefault()
    if (!query.trim()) return

    setSearched(true)

    // Check if it's a reference
    const ref = parseReference(query)
    if (ref) {
      setRefResult(ref)
      setResults([])
      return
    }

    setRefResult(null)
    // Search cached chapters
    const found = searchCached(query)
    setResults(found)
  }

  function handleClear() {
    setQuery('')
    setResults([])
    setSearched(false)
    setRefResult(null)
    inputRef.current?.focus()
  }

  return (
    <div className="screen">
      <header className="screen-header">
        <h1 className="screen-title">Search</h1>
      </header>

      <div className="search-body">
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-input-wrap">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              className="search-input"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="e.g. John 3:16  or  love"
              autoCapitalize="none"
              autoCorrect="off"
            />
            {query && (
              <button type="button" className="clear-btn" onClick={handleClear}>✕</button>
            )}
          </div>
          <button type="submit" className="search-btn">Search</button>
        </form>

        {!searched && (
          <div className="search-hint">
            <p><strong>Reference search:</strong> Type a Bible reference like <em>John 3:16</em> or <em>Genesis 1</em> to jump there directly.</p>
            <p><strong>Keyword search:</strong> Type any word or phrase to search through chapters you have already read. The more you read, the more you can search!</p>
          </div>
        )}

        {refResult && (
          <div className="ref-result">
            <p className="ref-found">Found reference:</p>
            <button
              className="ref-btn"
              onClick={() => onNavigateToVerse(refResult.book, refResult.chapter, refResult.verse)}
            >
              {refResult.book.name} {refResult.chapter}{refResult.verse ? `:${refResult.verse}` : ''}
            </button>
          </div>
        )}

        {searched && !refResult && results.length === 0 && (
          <div className="no-results">
            <p>No results found in your cached chapters.</p>
            <p className="hint">Try reading more chapters first — they get saved for offline search.</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="search-results">
            <p className="results-count">{results.length} result{results.length !== 1 ? 's' : ''}</p>
            {results.map((r, i) => (
              <button
                key={i}
                className="search-result-item"
                onClick={() => onNavigateToVerse(
                  BOOKS.find(b => b.name === r.book),
                  r.chapter,
                  r.verse
                )}
              >
                <span className="result-ref">{r.book} {r.chapter}:{r.verse}</span>
                <span className="result-text">{r.text}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
