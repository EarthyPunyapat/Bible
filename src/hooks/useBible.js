import { useState, useCallback } from 'react'

const API_BASE = 'https://bible-api.com'
const CACHE_PREFIX = 'bible_chapter_'

function getCacheKey(apiName, chapter) {
  return `${CACHE_PREFIX}${apiName}_${chapter}`
}

export function useBible() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchChapter = useCallback(async (book, chapter) => {
    const cacheKey = getCacheKey(book.apiName, chapter)
    const cached = localStorage.getItem(cacheKey)

    if (cached) {
      try {
        return JSON.parse(cached)
      } catch {
        localStorage.removeItem(cacheKey)
      }
    }

    setLoading(true)
    setError(null)

    try {
      const url = `${API_BASE}/${book.apiName}+${chapter}?translation=kjv&verse_numbers=true`
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()

      const verses = data.verses.map(v => ({
        verse: v.verse,
        text: v.text.trim(),
      }))

      const result = { book: book.name, chapter, verses }
      localStorage.setItem(cacheKey, JSON.stringify(result))
      return result
    } catch (err) {
      setError('Could not load chapter. Check your internet connection.')
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  // Search cached chapters for a keyword
  const searchCached = useCallback(query => {
    const q = query.toLowerCase().trim()
    if (!q) return []

    const results = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (!key.startsWith(CACHE_PREFIX)) continue
      try {
        const data = JSON.parse(localStorage.getItem(key))
        if (!data?.verses) continue
        for (const v of data.verses) {
          if (v.text.toLowerCase().includes(q)) {
            results.push({
              book: data.book,
              chapter: data.chapter,
              verse: v.verse,
              text: v.text,
            })
          }
        }
      } catch {
        // skip
      }
    }
    return results
  }, [])

  return { fetchChapter, searchCached, loading, error }
}
