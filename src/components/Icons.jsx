const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function FlowerMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 38"
      aria-hidden="true"
      focusable="false"
      {...strokeProps}
    >
      <path d="M0 16h17M47 16h17" />
      <path d="M32 31V16" />
      <path d="M32 22.5c-5.6-.2-9-3.1-9.5-8 4.8-.4 8.2 2.3 9.5 8Z" />
      <path d="M32 22.5c5.6-.2 9-3.1 9.5-8-4.8-.4-8.2 2.3-9.5 8Z" />
      <path d="M32 16.5c-3.4-3-2.9-7.1.4-9.8 3.4 2.8 3.3 6.7-.4 9.8Z" />
      <circle cx="32" cy="5.7" r="2.2" />
      <path d="M26.8 34c1.6-3 2.9-4 5.2-4.1 2.3.1 3.6 1.1 5.2 4.1" />
    </svg>
  )
}

export function FloralCorner({ className = '', style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
      {...strokeProps}
    >
      <path d="M6 88V57C6 31 24 11 52 6" />
      <path d="M6 66c18.5-.4 31.2 7.7 37 26-18.3.4-30.6-8.2-37-26Z" />
      <path d="M17 39C9.8 25.1 17.2 9.8 32.9 6 38.8 21.2 31.2 34.5 17 39Z" />
      <path d="M38 19c7.8-8.9 20.2-6.6 26.8 3.8C55.4 31.9 43.6 30.6 38 19Z" />
      <path d="M24 50c-6.2-5.4-6.1-13.1-.8-18.4 6.7 4.5 7.8 11.7.8 18.4Z" />
      <path d="M43 35c4.7-4.4 10.8-3.7 14.3 1.7-4.3 4.8-10.4 4.1-14.3-1.7Z" />
      <circle cx="37.5" cy="10.5" r="2" />
      <circle cx="63.5" cy="18.5" r="1.5" />
      <path d="M10 82c10-.8 17 2.4 22 9" />
    </svg>
  )
}

export function SocialIcon({ name, size = 16 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    focusable: 'false',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  if (name === 'instagram') {
    return (
      <svg {...common}>
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="4.7" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.6" r=".8" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'facebook') {
    return (
      <svg {...common}>
        <path d="M14.8 21v-7.9h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7v-2.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H8.8v3.1h2.8V21" />
      </svg>
    )
  }

  if (name === 'whatsapp') {
    return (
      <svg {...common}>
        <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3a8.5 8.5 0 1 1 15.6-4.5Z" />
        <path d="M8.6 7.9c.3-.6.6-.6 1-.6h.6c.2 0 .4.1.5.5l.6 1.6c.1.3 0 .5-.2.7l-.7.8c-.2.2-.1.4 0 .6.8 1.5 2.1 2.7 3.7 3.3.2.1.4.1.6-.1l.9-1c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.4-.8 1.9-.6.5-1.4.8-2.4.6-1-.2-2.4-.6-4-2-1.9-1.7-3.1-3.6-3.5-4.5-.4-.9-.6-1.8-.4-2.5.1-.3.3-.6.5-.9Z" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="m21 4-3.1 15.1c-.2 1-.8 1.2-1.6.8l-4.4-3.2-2.1 2c-.2.2-.4.4-.9.4l.3-4.5 8.2-7.4c.4-.3-.1-.5-.5-.2L7 13.3 2.7 12c-.9-.3-.9-.9.2-1.3L19.8 3.7c.8-.3 1.5.2 1.2.3Z" />
    </svg>
  )
}

export function ArrowDown({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 3v13M5.5 11.5 10 16l4.5-4.5" />
    </svg>
  )
}

export function StarFlower({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M32 4c5 10 9 14 19 15-6 8-7 12-4 23-11-4-16-3-25 4 1-11-1-16-9-22 10-3 14-8 19-20Z"
        fill="#b62c65"
        stroke="#f8e8b1"
        strokeWidth="2"
      />
      <path
        d="M32 18c3.5 6.2 6.2 8.7 12.6 9.7-4 5.2-4.8 8.2-3 15.2-7.2-2.6-10.6-2-16.4 2.6.6-7.3-.7-10.5-6-14.6 6.8-2 9.4-5.4 12.8-12.9Z"
        fill="#e76b9d"
      />
      <circle cx="32" cy="32" r="4.3" fill="#f6d95d" />
    </svg>
  )
}

export function RoseMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M32 35c-7.6 0-13.2-5.3-13.2-11.8 0-7 6-12.7 13.2-12.7s13.2 5.7 13.2 12.7C45.2 29.7 39.6 35 32 35Z" />
      <path d="M32 30c-4.7 0-8.3-3.1-8.3-7 0-4.2 3.7-7.6 8.3-7.6s8.3 3.4 8.3 7.6c0 3.9-3.6 7-8.3 7Z" />
      <path d="M32 25c-2.2 0-3.9-1.2-3.9-2.9 0-1.8 1.7-3.2 3.9-3.2s3.9 1.4 3.9 3.2c0 1.7-1.7 2.9-3.9 2.9Z" />
      <path d="M29 35c-1.1 7-4.8 11.6-11.2 14M35 35c1.1 7 4.8 11.6 11.2 14" />
    </svg>
  )
}

export function TruckIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" {...strokeProps}>
      <path d="M5 17h36v29H5zM41 27h9l7 8v11H41z" />
      <circle cx="17" cy="47" r="5" />
      <circle cx="49" cy="47" r="5" />
      <path d="M22 47h22M41 31h8l4 5" />
    </svg>
  )
}

export function CameraIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" {...strokeProps}>
      <rect x="9" y="18" width="46" height="33" rx="3" />
      <path d="M22 18l4-7h12l4 7" />
      <circle cx="32" cy="34" r="10" />
      <circle cx="32" cy="34" r="4" />
      <path d="M47 25h2" />
    </svg>
  )
}

export function FlowerPotIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" {...strokeProps}>
      <path d="M18 37h28l-4 19H22l-4-19Z" />
      <path d="M14 37h36" />
      <path d="M32 37V20" />
      <path d="M32 28c-6-.1-10-2.9-11-8 5.9-.3 9.5 2.5 11 8ZM32 24c6-.1 10-2.9 11-8-5.9-.3-9.5 2.5-11 8Z" />
      <circle cx="32" cy="12" r="4" />
    </svg>
  )
}
