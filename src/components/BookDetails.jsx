import React, { useEffect, useRef } from 'react'
import { coverUrlFromDoc } from '../utils/openLibrary.js'

export default function BookDetails({ open, doc, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open) {
      dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  if (!doc) return null

  const coverUrl = coverUrlFromDoc(doc, 'L')
  const authors = doc.author_name?.join(', ')

  return (
    <dialog ref={dialogRef} className="backdrop:bg-black/40 rounded-xl max-w-3xl w-[92vw] md:w-[80vw] p-0 border border-gray-200 dark:border-gray-800 shadow-soft">
      <div className="p-4 md:p-6">
        <div className="flex items-start gap-4">
          <div className="w-32 md:w-40 shrink-0 bg-gray-100 dark:bg-gray-800 aspect-[2/3] overflow-hidden rounded">
            {coverUrl ? (
              <img src={coverUrl} alt="Book cover" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No cover</div>
            )}
          </div>
          <div className="min-w-0">
            <h2 className="text-xl font-semibold tracking-tight">{doc.title}</h2>
            {authors && <p className="text-gray-600 dark:text-gray-400">{authors}</p>}
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {doc.first_publish_year && (
                <div><span className="text-gray-500">First published:</span> {doc.first_publish_year}</div>
              )}
              {doc.language && (
                <div><span className="text-gray-500">Languages:</span> {doc.language.join(', ')}</div>
              )}
              {doc.publisher && (
                <div className="col-span-2"><span className="text-gray-500">Publishers:</span> {doc.publisher.slice(0, 5).join(', ')}</div>
              )}
              {doc.subject && (
                <div className="col-span-2"><span className="text-gray-500">Subjects:</span> {doc.subject.slice(0, 10).join(', ')}</div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <a
            href={`https://openlibrary.org${doc.key}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary h-9"
          >
            View on Open Library
          </a>
          <button
            onClick={onClose}
            className="btn-primary h-9"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  )
}
