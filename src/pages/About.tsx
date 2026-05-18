import { Link } from 'react-router-dom';

export function About() {
  return (
    <main className="app">
      <section className="search-section">
        <Link to="/?page=1">Back to search</Link>
        <h1>About this app</h1>
        <p>Author: Yesset Humanman.</p>
        <p>
          Built for the{' '}
          <a href="https://rs.school/courses/reactjs" target="_blank" rel="noreferrer">
            RS School React course
          </a>
          .
        </p>
      </section>
    </main>
  );
}
