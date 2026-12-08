export function TrophyIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
      <path d="M16 5h3v2a3 3 0 0 1-3 3M8 5H5v2a3 3 0 0 0 3 3M12 13v4M8 20h8M9 17h6" />
    </svg>
  )
}

export function RocketIcon({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path className="rocket-flame" d="M13 24.5c0 2.5 1.3 4.5 3 5.5 1.7-1 3-3 3-5.5z" fill="#F08A3C" />
      <path d="M14.2 24.5c0 1.6.8 3 1.8 3.7 1-.7 1.8-2.1 1.8-3.7z" fill="#FFE36E" />
      <path d="M11 17.5l-3.5 3.2v3.3l4.2-2zM21 17.5l3.5 3.2v3.3l-4.2-2z" fill="#E2557B" />
      <path d="M16 2.5c4 3 5.5 8 5.5 12.5 0 3.5-.8 6.5-1.8 9.5h-7.4c-1-3-1.8-6-1.8-9.5C10.5 10.5 12 5.5 16 2.5z" fill="#FBF7EE" stroke="#1B2740" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="16" cy="12.5" r="2.6" fill="#4A8BE0" stroke="#1B2740" strokeWidth="1.2" />
      <path d="M13.4 5.6c1.6-.7 3.6-.7 5.2 0" stroke="#E2557B" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.31l-.35-.21-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.03c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.6 23.6l6.01-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.04-1.18-5.89-3.33-8.03" />
    </svg>
  )
}
