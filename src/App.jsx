import React, { useState, useEffect } from 'react'
import BottomNav from './components/BottomNav'
import BookList from './components/BookList'
import ChapterList from './components/ChapterList'
import Reader from './components/Reader'
import Search from './components/Search'
import Bookmarks from './components/Bookmarks'
import Notes from './components/Notes'
import Settings from './components/Settings'
import { useLocalStorage } from './hooks/useLocalStorage'

// Read tab sub-screens
// 'books' | 'chapters' | 'reader'

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage('app_tab', 'read')
  const [readScreen, setReadScreen] = useState('books')
  const [selectedBook, setSelectedBook] = useLocalStorage('last_book', null)
  const [selectedChapter, setSelectedChapter] = useLocalStorage('last_chapter', 1)

  const [bookmarks, setBookmarks] = useLocalStorage('bookmarks', [])
  const [highlights, setHighlights] = useLocalStorage('highlights', {})
  const [notes, setNotes] = useLocalStorage('notes', {})
  const [fontSize, setFontSize] = useLocalStorage('font_size', 18)
  const [theme, setTheme] = useLocalStorage('theme', 'light')

  // Apply theme and font size to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.style.setProperty('--reader-font-size', `${fontSize}px`)
  }, [fontSize])

  // If we have a last position, start at reader
  useEffect(() => {
    if (selectedBook && selectedChapter) {
      setReadScreen('reader')
    }
  }, [])

  function handleSelectBook(book) {
    setSelectedBook(book)
    setReadScreen('chapters')
  }

  function handleSelectChapter(ch) {
    setSelectedChapter(ch)
    setReadScreen('reader')
  }

  function handleNavigate(book, chapter, verse) {
    setSelectedBook(book)
    setSelectedChapter(chapter)
    setReadScreen('reader')
    setActiveTab('read')
  }

  function handleBookmark(bm) {
    setBookmarks(prev => {
      const exists = prev.some(b => b.key === bm.key)
      if (exists) {
        return prev.filter(b => b.key !== bm.key)
      }
      return [bm, ...prev]
    })
  }

  function handleRemoveBookmark(key) {
    setBookmarks(prev => prev.filter(b => b.key !== key))
  }

  function handleHighlight(verseKey, colorId) {
    setHighlights(prev => {
      if (colorId === null) {
        const next = { ...prev }
        delete next[verseKey]
        return next
      }
      return { ...prev, [verseKey]: colorId }
    })
  }

  function handleNote(verseKey, text) {
    setNotes(prev => ({ ...prev, [verseKey]: text }))
  }

  function handleDeleteNote(key) {
    setNotes(prev => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function handleTabChange(tab) {
    setActiveTab(tab)
    if (tab === 'read' && readScreen === 'books' && selectedBook) {
      setReadScreen('chapters')
    }
  }

  function renderReadTab() {
    if (readScreen === 'books') {
      return <BookList onSelectBook={handleSelectBook} />
    }
    if (readScreen === 'chapters' && selectedBook) {
      return (
        <ChapterList
          book={selectedBook}
          onSelectChapter={handleSelectChapter}
          onBack={() => setReadScreen('books')}
        />
      )
    }
    if (readScreen === 'reader' && selectedBook) {
      return (
        <Reader
          book={selectedBook}
          chapter={selectedChapter}
          highlights={highlights}
          bookmarks={bookmarks}
          notes={notes}
          onHighlight={handleHighlight}
          onBookmark={handleBookmark}
          onNote={handleNote}
          onBack={() => setReadScreen('chapters')}
          onNavigate={(book, chapter) => {
            setSelectedBook(book)
            setSelectedChapter(chapter)
          }}
        />
      )
    }
    return <BookList onSelectBook={handleSelectBook} />
  }

  return (
    <div className="app">
      <main className="app-main">
        {activeTab === 'read' && renderReadTab()}
        {activeTab === 'search' && (
          <Search onNavigateToVerse={handleNavigate} />
        )}
        {activeTab === 'bookmarks' && (
          <Bookmarks
            bookmarks={bookmarks}
            onNavigate={handleNavigate}
            onRemove={handleRemoveBookmark}
          />
        )}
        {activeTab === 'notes' && (
          <Notes
            notes={notes}
            onNavigate={handleNavigate}
            onDelete={handleDeleteNote}
          />
        )}
        {activeTab === 'settings' && (
          <Settings
            fontSize={fontSize}
            onFontSize={setFontSize}
            theme={theme}
            onTheme={setTheme}
          />
        )}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  )
}
