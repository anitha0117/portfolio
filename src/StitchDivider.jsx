export default function StitchDivider({ id, color = "var(--gold)", height = 18 }) {
  return (
    <svg
      className="stitch-divider"
      viewBox="0 0 200 20"
      preserveAspectRatio="none"
      style={{ height }}
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M0,10 Q5,-1 10,10 Q15,21 20,10"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <rect width="200" height="20" fill={`url(#${id})`} />
    </svg>
  );
}
