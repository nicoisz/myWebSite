export default function Flag({ code }) {
  if (code === 'es') {
    return (
      <svg viewBox="0 0 24 16" role="img" aria-hidden="true" focusable="false">
        <rect width="24" height="16" fill="#c60b1e" />
        <rect y="4" width="24" height="8" fill="#ffc400" />
      </svg>
    )
  }

  if (code === 'en') {
    return (
      <svg viewBox="0 0 24 16" role="img" aria-hidden="true" focusable="false">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3.2" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#c8102e" strokeWidth="1.4" />
        <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="5.4" />
        <path d="M12 0 V16 M0 8 H24" stroke="#c8102e" strokeWidth="3.2" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 16" role="img" aria-hidden="true" focusable="false">
      <rect width="24" height="16" fill="#009c3b" />
      <polygon points="12,1.8 22.2,8 12,14.2 1.8,8" fill="#ffdf00" />
      <circle cx="12" cy="8" r="3.1" fill="#002776" />
      <path d="M8.9 7.2 Q12 9.2 15.1 7.2" stroke="#ffffff" strokeWidth="0.9" fill="none" />
    </svg>
  )
}
