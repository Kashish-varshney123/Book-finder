import React from 'react'

function PageButton({ active, disabled, onClick, children, ariaLabel }) {
  const base = 'btn px-3 py-1 border text-sm'
  const styles = active
    ? 'bg-brand-600 text-white border-brand-700 hover:bg-brand-700'
    : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-700 hover:bg-gray-50'

  return (
    <button
      className={`${base} ${styles}`} disabled={disabled} onClick={onClick} aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}

export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null

  const go = (p) => () => onChange(Math.min(Math.max(1, p), total))
  const prevDisabled = current <= 1
  const nextDisabled = current >= total

  const windowPages = []
  const start = Math.max(1, current - 2)
  const end = Math.min(total, current + 2)
  for (let i = start; i <= end; i++) windowPages.push(i)

  return (
    <nav className="flex items-center gap-2" aria-label="Pagination">
      <PageButton disabled={prevDisabled} onClick={go(current - 1)} ariaLabel="Previous page">Prev</PageButton>
      {start > 1 && (
        <>
          <PageButton onClick={go(1)}>1</PageButton>
          {start > 2 && <span className="text-gray-500">…</span>}
        </>
      )}
      {windowPages.map(p => (
        <PageButton key={p} active={p === current} onClick={go(p)} ariaLabel={`Page ${p}`}>{p}</PageButton>
      ))}
      {end < total && (
        <>
          {end < total - 1 && <span className="text-gray-500">…</span>}
          <PageButton onClick={go(total)} ariaLabel={`Page ${total}`}>{total}</PageButton>
        </>
      )}
      <PageButton disabled={nextDisabled} onClick={go(current + 1)} ariaLabel="Next page">Next</PageButton>
    </nav>
  )}
