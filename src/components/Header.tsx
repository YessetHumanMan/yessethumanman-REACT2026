import { RouterNavLink } from './RouterLink';

export function Header() {
  return (
    <div className="header">
      <nav className="nav-links" aria-label="Main navigation">
        <RouterNavLink to="/?page=1">Search</RouterNavLink>
        <RouterNavLink to="/about">About</RouterNavLink>
      </nav>
      <h1>Rick and Morty Search</h1>
      <p>Search characters by name.</p>
    </div>
  );
}
