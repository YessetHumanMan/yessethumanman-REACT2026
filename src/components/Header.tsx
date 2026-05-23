import { useTheme } from '../context/useTheme';
import { RouterNavLink } from './RouterLink';

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="header">
      <div className="top-bar">
        <nav className="nav-links" aria-label="Main navigation">
          <RouterNavLink to="/?page=1">Search</RouterNavLink>
          <RouterNavLink to="/about">About</RouterNavLink>
        </nav>
        <label className="theme-control">
          Theme
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value as typeof theme)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>
      <h1>Rick and Morty Search</h1>
      <p>Search characters by name.</p>
    </div>
  );
}
