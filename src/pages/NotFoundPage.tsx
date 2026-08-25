import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-6xl text-center py-20">
      <h1 className="text-6xl font-bold text-[var(--text-h)] mb-4">404</h1>
      <p className="text-[var(--text)] mb-8">Page not found.</p>
      <Link to="/" className="text-[var(--accent)] hover:underline">
        Back to Home
      </Link>
    </div>
  )
}
