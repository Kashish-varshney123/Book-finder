import React from 'react'
import { coverUrlFromDoc } from '../utils/openLibrary.js'

export default function BookCard({ doc, onClick }) {
  const coverUrl = coverUrlFromDoc(doc, 'M')
  const authors = doc.author_name?.join(', ')
  const year = doc.first_publish_year

  return (
    <button
      onClick={onClick}
      className="group text-left card overflow-hidden focus:outline-none focus:ring-2 focus:ring-brand-500 transition duration-200"
    >
      <div className="aspect-[2/3] bg-gray-100 dark:bg-gray-800 overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover of ${doc.title}`}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No cover</div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-[0.98rem] font-semibold leading-snug line-clamp-2 min-h-[2.6rem] group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors duration-200">{doc.title}</h3>
        <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 line-clamp-1">{authors || 'Unknown author'}</p>
        {year && (
          <p className="mt-1 text-xs text-gray-500">First published: {year}</p>
        )}
      </div>
    </button>
  )
}
