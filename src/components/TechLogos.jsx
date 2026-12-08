export function TechLogo({ name }) {
  const key = name.toLowerCase();

  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8l.01 1.9h3.9v.6H6.5S4 6 4 9.7s2.2 3.6 2.2 3.6h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2zm-2 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
          fill="#38BDF8"
        />
        <path
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8l-.01-1.9h-3.9v-.6h5.5S20 18 20 14.3s-2.2-3.6-2.2-3.6h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.2S8 22 12.1 22zm2-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
          fill="#FACC15"
        />
      </svg>
    );
  }

  if (key === 'javascript') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
        <text x="12" y="16.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000">
          JS
        </text>
      </svg>
    );
  }

  if (key === 'c' || key === 'embedded c') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#3B82F6" opacity="0.9" />
        <text x="12" y="15.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
          C
        </text>
      </svg>
    );
  }

  if (key.includes('html')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
        <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" fill="#E34F26" />
        <text x="12" y="15" textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">
          5
        </text>
      </svg>
    );
  }

  if (key === 'css') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
        <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" fill="#264DE4" />
        <text x="12" y="15" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#fff">
          CSS
        </text>
      </svg>
    );
  }

  if (key.includes('sql')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="#38BDF8" strokeWidth="1.8">
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </svg>
    );
  }

  if (key.includes('supabase')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="#3ECF8E" />
      </svg>
    );
  }

  if (key.includes('git') && !key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="#F05032" strokeWidth="2">
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="12" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="M6 8.5v7M8 7l8 4" />
      </svg>
    );
  }

  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.33 1.08 2.9.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
      </svg>
    );
  }

  if (key.includes('arduino')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="#00979D" strokeWidth="2">
        <circle cx="8" cy="12" r="4.5" />
        <circle cx="16" cy="12" r="4.5" />
      </svg>
    );
  }

  if (key.includes('ai') || key.includes('prompt')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="#A78BFA" strokeWidth="1.8">
        <path d="M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2L12 3z" />
      </svg>
    );
  }

  if (key.includes('power')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="#8B5CF6" strokeWidth="2">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
      </svg>
    );
  }

  if (key.includes('pandas') || key.includes('numpy') || key.includes('matplotlib') || key.includes('excel') || key.includes('data')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="#60A5FA" strokeWidth="2">
        <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="#94A3B8" strokeWidth="1.8">
      <rect x="5" y="5" width="14" height="14" rx="3" />
      <circle cx="12" cy="12" r="2.5" fill="#60A5FA" stroke="none" />
    </svg>
  );
}
