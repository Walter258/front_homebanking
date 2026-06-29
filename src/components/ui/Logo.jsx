/**
 * Logo visual para Financiera Efectiva.
 * Isotipo SVG institucional, sin depender de imágenes externas ni rutas visibles.
 */
export default function Logo({
  size = 44,
  wordmark = true,
  variant = 'dark',
  subtitle = 'TU FINANCIERA',
}) {
  const textColor = variant === 'light' ? '#ffffff' : '#061858'
  const subColor = variant === 'light' ? 'rgba(255,255,255,.82)' : '#607089'
  const nameSize = Math.round(size * 0.5)
  const subSize = Math.max(9, Math.round(size * 0.23))

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Financiera Efectiva"
        role="img"
      >
        <defs>
          <linearGradient id="efectivaMark" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#39b54a" />
            <stop offset="0.55" stopColor="#1fb6aa" />
            <stop offset="1" stopColor="#061858" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#efectivaMark)" />
        <path
          d="M18 34.2c0-9.3 6.6-16.2 16.3-16.2 4.7 0 8.6 1.4 11.7 4.2l-5.3 6.1c-1.8-1.5-3.7-2.4-6.2-2.4-4.4 0-7.5 3.4-7.5 8.1s3.2 8.3 7.8 8.3c2.9 0 5.2-1.1 7.1-3l5 5.8c-3.2 3.3-7.2 5-12.4 5C24.7 50.1 18 43.3 18 34.2Z"
          fill="#fff"
          opacity=".96"
        />
        <path
          d="M19.5 16h27.8v7.2H28.1v5.1h15.8v6.9H28.1v13.3h-8.6V16Z"
          fill="#ffffff"
          opacity=".9"
        />
      </svg>

      {wordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.04 }}>
          <span style={{ fontWeight: 800, fontSize: nameSize, color: textColor, letterSpacing: '-0.5px' }}>
            Financiera Efectiva
          </span>
          {subtitle && (
            <span style={{ fontSize: subSize, fontWeight: 700, color: subColor, letterSpacing: '1.2px' }}>
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  )
}
