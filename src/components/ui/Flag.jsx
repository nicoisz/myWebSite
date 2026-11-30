export default function Flag({ code }) {
  if (code === 'es') {
    return (
      <svg viewBox="0 0 24 16" role="img" aria-hidden="true" focusable="false">
        <rect width="24" height="16" fill="#ffffff" />
        <rect y="8" width="24" height="8" fill="#d52b1e" />
        <rect width="8" height="8" fill="#0039a6" />
        <polygon
          fill="#ffffff"
          points="4,2.3 4.4,3.45 5.62,3.48 4.65,4.21 5,5.38 4,4.68 3,5.38 3.35,4.21 2.38,3.48 3.6,3.45"
        />
      </svg>
    )
  }

  if (code === 'en') {
    return (
      <svg viewBox="0 0 24 16" role="img" aria-hidden="true" focusable="false">
        <rect width="24" height="16" fill="#ffffff" />
        <g fill="#b22234">
          <rect y="0" width="24" height="1.23" />
          <rect y="2.46" width="24" height="1.23" />
          <rect y="4.92" width="24" height="1.23" />
          <rect y="7.38" width="24" height="1.23" />
          <rect y="9.85" width="24" height="1.23" />
          <rect y="12.31" width="24" height="1.23" />
          <rect y="14.77" width="24" height="1.23" />
        </g>
        <rect width="10.2" height="8.62" fill="#3c3b6e" />
        <g fill="#ffffff">
          <circle cx="1.6" cy="1.6" r="0.33" />
          <circle cx="3.7" cy="1.6" r="0.33" />
          <circle cx="5.8" cy="1.6" r="0.33" />
          <circle cx="7.9" cy="1.6" r="0.33" />
          <circle cx="2.6" cy="3.3" r="0.33" />
          <circle cx="4.7" cy="3.3" r="0.33" />
          <circle cx="6.8" cy="3.3" r="0.33" />
          <circle cx="8.9" cy="3.3" r="0.33" />
          <circle cx="1.6" cy="5" r="0.33" />
          <circle cx="3.7" cy="5" r="0.33" />
          <circle cx="5.8" cy="5" r="0.33" />
          <circle cx="7.9" cy="5" r="0.33" />
          <circle cx="2.6" cy="6.7" r="0.33" />
          <circle cx="4.7" cy="6.7" r="0.33" />
          <circle cx="6.8" cy="6.7" r="0.33" />
          <circle cx="8.9" cy="6.7" r="0.33" />
        </g>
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
