import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main className="app">
      <section className="search-section not-found">
        <h1>404</h1>
        <p>Page was not found.</p>
        <Link className="secondary-button" to="/?page=1">
          Return to main app
        </Link>
      </section>
    </main>
  );
}
