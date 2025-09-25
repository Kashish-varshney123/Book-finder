const BASE = 'https://openlibrary.org'

export async function searchBooks({ title, author, isbn, page = 1, limit = 20, signal }) {
  const url = new URL(BASE + '/search.json')
  // Prefer explicit param based on provided field
  if (isbn) {
    url.searchParams.set('isbn', isbn)
  } else if (author) {
    url.searchParams.set('author', author)
  } else if (title) {
    url.searchParams.set('title', title)
  }
  url.searchParams.set('page', String(page))
  url.searchParams.set('limit', String(limit))

  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error('Network error')
  return res.json()
}

export function coverUrlFromDoc(doc, size = 'M') {
  // Prefer cover_i numeric id when available
  if (doc.cover_i) {
    return `https://covers.openlibrary.org/b/id/${doc.cover_i}-${size}.jpg`
  }
  // Fallback: try first edition key as OLID
  const olid = doc.edition_key?.[0]
  if (olid) {
    return `https://covers.openlibrary.org/b/olid/${olid}-${size}.jpg`
  }
  return ''
}
