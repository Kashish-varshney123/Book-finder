import React, { useEffect, useMemo, useState } from 'react'
import SearchBar from './components/SearchBar.jsx'
import BookCard from './components/BookCard.jsx'
import Pagination from './components/Pagination.jsx'
import BookDetails from './components/BookDetails.jsx'
import { searchBooks } from './utils/openLibrary.js'
import ThemeToggle from './components/ThemeToggle.jsx'
import SkeletonGrid from './components/SkeletonGrid.jsx'
import Brand from './components/Brand.jsx'
import Filters from './components/Filters.jsx'

const PAGE_SIZE = 20

export default function App() {
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState('title') // 'title' | 'author' | 'isbn'
  const [page, setPage] = useState(1)
  const [results, setResults] = useState([])
  const [numFound, setNumFound] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedBook, setSelectedBook] = useState(null)
  const [filters, setFilters] = useState({ language: '', yearFrom: '', yearTo: '' })

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(numFound / PAGE_SIZE))
  }, [numFound])

  const availableLanguages = useMemo(() => {
    const set = new Set()
    for (const d of results) {
      (d.language || []).forEach(l => set.add(l))
    }
    return Array.from(set).sort()
  }, [results])

  const filteredResults = useMemo(() => {
    const yf = filters.yearFrom ? parseInt(filters.yearFrom, 10) : null
    const yt = filters.yearTo ? parseInt(filters.yearTo, 10) : null
    const lang = filters.language || null
    return results.filter(d => {
      const y = d.first_publish_year || null
      if (yf && (!y || y < yf)) return false
      if (yt && (!y || y > yt)) return false
      if (lang && !(d.language || []).includes(lang)) return false
      return true
    })
  }, [results, filters])

  useEffect(() => {
    if (!query) {
      setResults([])
      setNumFound(0)
      return
    }
    const controller = new AbortController()

    async function fetchData() {
      setLoading(true)
      setError('')
      try {
        const params = { page, limit: PAGE_SIZE, signal: controller.signal }
        if (mode === 'author') {
          params.author = query
        } else if (mode === 'isbn') {
          params.isbn = query
        } else {
          params.title = query
        }
        const data = await searchBooks(params)
        setResults(data.docs)
        setNumFound(data.numFound || 0)
      } catch (e) {
        if (e.name !== 'AbortError') {
          setError('Failed to fetch books. Please try again.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    return () => controller.abort()
  }, [query, page, mode])

  function onSearch(input) {
    setPage(1)
    setQuery(input.trim())
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 backdrop-blur border-b border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-950/70 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 to-transparent dark:from-brand-900/20" aria-hidden="true" />
        <div className="container-app py-4">
          <div className="flex items-center justify-between gap-4">
            <Brand />
            <ThemeToggle />
          </div>
          <div className="mt-4">
            <SearchBar onSearch={onSearch} defaultValue="" mode={mode} onModeChange={(m) => { setMode(m); setPage(1); }} />
          </div>
          <div className="mt-3">
            <Filters
              languages={availableLanguages}
              values={filters}
              onChange={(next) => setFilters(prev => ({ ...prev, ...next }))}
              onClear={() => setFilters({ language: '', yearFrom: '', yearTo: '' })}
            />
          </div>
        </div>
      </header>

      <main className="container-app py-6">
        {loading && (
          <div className="bg-dots rounded-xl p-3 md:p-4 border border-gray-200 dark:border-gray-800">
            <SkeletonGrid count={10} />
          </div>
        )}

        {!loading && error && (
          <div className="py-8 text-center text-red-600">{error}</div>
        )}

        {!loading && !error && query && results.length === 0 && (
          <div className="py-16 text-center text-gray-600 dark:text-gray-400">
            <div className="text-4xl mb-2">📚</div>
            <p className="font-medium">No results for "{query}"</p>
            <p className="text-sm mt-1">Try a different title, author name, or an ISBN like 9780261103573.</p>
          </div>
        )}

        {!loading && !error && results.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">Showing {filteredResults.length.toLocaleString()} of {numFound.toLocaleString()} results</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Page {page} of {totalPages}</p>
            </div>

            <div className="bg-dots rounded-xl p-3 md:p-4 border border-gray-200 dark:border-gray-800">
              <section className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {filteredResults.map((doc) => (
                  <BookCard key={(doc.key || doc.cover_i || Math.random()).toString()} doc={doc} onClick={() => setSelectedBook(doc)} />
                ))}
              </section>
            </div>

            <div className="mt-6 flex justify-center md:static sticky bottom-0 left-0 right-0 bg-slate-50/90 dark:bg-gray-950/90 backdrop-blur border-t border-gray-200 dark:border-gray-800 py-3 md:py-0">
              <Pagination current={page} total={totalPages} onChange={setPage} />
            </div>
          </>
        )}
      </main>

      <BookDetails open={!!selectedBook} doc={selectedBook} onClose={() => setSelectedBook(null)} />

      <footer className="border-t border-gray-200 dark:border-gray-800 mt-10">
        <div className="container-app py-6 text-sm text-gray-600 dark:text-gray-400">
          Data from Open Library.
        </div>
      </footer>
    </div>
  )
}
