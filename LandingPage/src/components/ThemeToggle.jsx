function SunIcon() {
      return (
            <svg className="theme-toggle__svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M12 2.5v2.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M12 19.4v2.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M4.9 4.9l1.5 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M17.6 17.6l1.5 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M2.5 12h2.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M19.4 12h2.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M4.9 19.1l1.5-1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M17.6 6.4l1.5-1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
      );
}

function MoonIcon() {
      return (
            <svg className="theme-toggle__svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                        d="M20.2 14.2A8.5 8.5 0 1 1 9.8 3.8a6.8 6.8 0 0 0 10.4 10.4Z"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                  />
            </svg>
      );
}

export default function ThemeToggle({ theme, onToggle }) {
      return (
            <button
                  type="button"
                  className="theme-toggle"
                  onClick={onToggle}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                  title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
                  <span className="theme-toggle__icon-wrap">{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</span>
            </button>
      );
}
