import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section>
      <h1 className="subtitle">Oh no! This page is missing</h1>
      <p>It may have been torn out, or the link might be wrong.</p>
      <Link to="/">Go to the first page</Link>
    </section>
  )
}

export default NotFound
