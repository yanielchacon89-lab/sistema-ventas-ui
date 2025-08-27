export default function IcAutomatizacionAI(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* átomo */}
      <ellipse cx="12.8" cy="10.8" rx="7.5" ry="3.8" />
      <ellipse transform="rotate(60 12.8 10.8)" cx="12.8" cy="10.8" rx="7.5" ry="3.8" />
      <ellipse transform="rotate(-60 12.8 10.8)" cx="12.8" cy="10.8" rx="7.5" ry="3.8" />
      <circle cx="12.8" cy="10.8" r="1.3" />
      {/* engranaje simple */}
      <circle cx="6" cy="17" r="2.3" />
      <path d="M6 13.2v1.1M6 19.7v1.1M3.3 17H2.2M9.8 17H8.7" />
    </svg>
  );
}