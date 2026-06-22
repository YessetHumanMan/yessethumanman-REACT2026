'use client';

import { useTheme } from '../context/useTheme';

type ThemeSwitcherProps = {
  label: string;
};

export function ThemeSwitcher({ label }: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();

  return (
    <label className="theme-control">
      {label}
      <select
        value={theme}
        onChange={(event) => setTheme(event.target.value as typeof theme)}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
