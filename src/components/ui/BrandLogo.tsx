interface BrandLogoProps {
  variant?: 'color' | 'light';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Geometric "d" emblem faithfully matching Impulso Digital's official brand identity
 * (Perfil_Redes / Portada_Facebook / Certificado assets).
 */
export function BrandLogo({
  variant = 'color',
  showWordmark = true,
  size = 'md',
}: BrandLogoProps) {
  const markSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;
  const fill = variant === 'light' ? '#F2F5FC' : '#325FEC';
  const textColor = variant === 'light' ? '#F8FAFF' : '#254EC8';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'sm' ? 8 : 10,
        lineHeight: 1,
      }}
    >
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top-left square pixel */}
        <rect x="0" y="0" width="25" height="25" fill={fill} />
        {/* Bottom-left angled triangle cut */}
        <polygon points="0,50 25,25 25,75 0,75" fill={fill} />
        {/* Right geometric frame forming the letter d */}
        <polygon
          points="50,0 100,0 100,100 25,100 25,75 75,75 75,25 25,25"
          fill={fill}
        />
      </svg>

      {showWordmark && (
        <span
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: textColor,
            fontSize: size === 'sm' ? '0.98rem' : size === 'lg' ? '1.35rem' : '1.1rem',
            lineHeight: 0.96,
          }}
        >
          <span>Impulso</span>
          <span>Digital</span>
        </span>
      )}
    </span>
  );
}
