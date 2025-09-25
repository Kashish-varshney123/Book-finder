import React, { useEffect, useRef, useState } from 'react'

export default function SearchBar({ onSearch, defaultValue = '', mode = 'title', onModeChange = () => {} }) {
  const [value, setValue] = useState(defaultValue)
  const inputRef = useRef(null)

  // auto focus on first load
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // debounce input
  useEffect(() => {
    const id = setTimeout(() => {
      if (value.trim().length >= 2) {
        onSearch(value)
      }
    }, 400)
    return () => clearTimeout(id)
  }, [value, onSearch])

  function handleSubmit(e) {
    e.preventDefault()
    onSearch(value)
  }

  const placeholder = mode === 'author'
    ? 'Search books by author (e.g., Agatha Christie)'
    : mode === 'isbn'
      ? 'Search by ISBN (e.g., 9780261103573)'
      : 'Search books by title (e.g., The Hobbit)'

  const tabs = [
    { key: 'title', label: 'Title' },
    { key: 'author', label: 'Author' },
    { key: 'isbn', label: 'ISBN' },
  ]

  return (
    <div className="card p-3">
      <div role="tablist" aria-label="Search mode" className="flex items-center gap-2 mb-3">
        {tabs.map(t => (
          <button
            key={t.key}
            role="tab"
            aria-selected={mode === t.key}
            onClick={() => onModeChange(t.key)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition border ${mode === t.key ? 'bg-brand-600 text-white border-brand-700' : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-700 hover:bg-gray-50'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <label htmlFor="q" className="sr-only">Search input</label>
        <input
          id="q"
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="input"
        />
        <button
          type="submit"
          className="btn-primary shrink-0"
          aria-label="Search"
        >
          Search
        </button>
      </form>
    </div>
  )
}
