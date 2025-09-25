# Book Finder (React + Vite + Tailwind)

A fast, accessible book search app using the Open Library Search API.

Live hosting: you can deploy on StackBlitz or CodeSandbox. This repo is ready for either.

## Features
- Search by Title, Author, or ISBN (debounced)
- Filters: Language and Year (from/to) applied client-side on current page
- Results grid with covers, title, authors, first publish year
- Pagination with total results (sticky on mobile)
- Book details modal (authors, languages, publishers, subjects, link to Open Library)
- Loading skeletons and refined empty/error states
- Dark mode with theme toggle
- Responsive and keyboard-accessible UI

## Tech
- React 18 + Vite
- Tailwind CSS
- Open Library Search API

## Getting Started

1. Install dependencies
```
npm install
```

2. Start dev server
```
npm run dev
```

3. Build for production
```
npm run build
npm run preview
```
## API
- Search: `https://openlibrary.org/search.json?title={query}|author={query}|isbn={value}&page=1&limit=20`
- Covers: `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg` (fallback to `olid`)

## Decisions & Notes
- Implemented Title/Author/ISBN modes using Open Library query params.
- Client-side filtering (language/year) for responsiveness and simplicity.
- `dialog` element is used for details modal for built-in accessibility and simplicity.
- Sticky pagination on mobile to improve thumb reach.
- Theming with a calm teal brand palette and Inter font.

## Limitations / Future Improvements
- Filters apply to the current fetched page only; server-side filtering would require different endpoints.
- URL sync for query/mode/filters/page would improve shareability (planned).
- Additional accessibility testing (screen readers, focus traps) recommended.
- Page size is static; could adapt to screen size.
- Unit tests can be added for `openLibrary` utils and key components.

## Deployment
- StackBlitz: Upload/import the `book-finder/` folder; it auto-installs and runs.
- CodeSandbox: Import the folder or Git repo; it auto-installs and runs.
- Verify hard reloads, dark mode, and mobile layout.

## Credits
- Data from Open Library
