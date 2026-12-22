const PATHS = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  movies: 'M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4',
  login: 'M14 4h6v16h-6M3 12h12M11 8l4 4-4 4',
  logout: 'M10 4H4v16h6M9 12h12M17 8l4 4-4 4',
};

/** Decorative icon. The text next to it gives the accessible name. */
export function NavIcon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg
      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
