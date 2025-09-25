import React, { useState } from 'react'

export default function Filters({ languages = [], values, onChange, onClear }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card">
      <div className="p-3 md:hidden flex items-center justify-between">
        <div className="text-sm font-medium">Filters</div>
        <button
          type="button"
          className="btn-secondary h-8 px-3"
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          {open ? 'Hide' : 'Show'}
        </button>
      </div>
      <div className={`p-3 pt-0 md:pt-3 ${open ? 'block' : 'hidden'} md:block`}>
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-end">
          <div className="w-full md:w-1/3">
            <label htmlFor="language" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Language</label>
            <select
              id="language"
              value={values.language}
              onChange={(e) => onChange({ language: e.target.value })}
              className="input"
            >
              <option value="">All languages</option>
              {languages.map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className="w-full md:w-1/3">
            <label htmlFor="yearFrom" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Year from</label>
            <input
              id="yearFrom"
              type="number"
              inputMode="numeric"
              placeholder="e.g., 1950"
              value={values.yearFrom}
              onChange={(e) => onChange({ yearFrom: e.target.value })}
              className="input"
            />
          </div>
          <div className="w-full md:w-1/3">
            <label htmlFor="yearTo" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Year to</label>
            <input
              id="yearTo"
              type="number"
              inputMode="numeric"
              placeholder="e.g., 2020"
              value={values.yearTo}
              onChange={(e) => onChange({ yearTo: e.target.value })}
              className="input"
            />
          </div>
          <div className="flex gap-2 md:ml-auto">
            <button type="button" className="btn-secondary" onClick={onClear}>Clear</button>
          </div>
        </div>
      </div>
    </div>
  )
}
