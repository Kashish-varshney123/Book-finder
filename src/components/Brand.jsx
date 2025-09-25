import React from 'react'

export default function Brand() {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-600 text-white shadow-soft">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M4 6.5C4 5.12 5.12 4 6.5 4H19a1 1 0 011 1v13a1 1 0 01-1.3.95l-1.92-.64a5 5 0 00-3.16 0l-1.92.64a5 5 0 01-3.16 0l-1.92-.64A3 3 0 004 16.5V6.5z" fill="currentColor"/>
        </svg>
      </span>
      <div className="leading-tight">
        <div className="text-lg font-semibold tracking-tight">Book Finder</div>
        <div className="text-xs text-gray-600 dark:text-gray-400">by Open Library</div>
      </div>
    </div>
  )
}
