export default function IcSucursalesUsuarios(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* tienda */}
      <path d="M3 9l2.5-5h13L21 9v8H3z" />
      <path d="M3 9h18M8 13h8" />
      {/* usuario minimal */}
      <circle cx="18.2" cy="6.5" r="2.2" />
      <path d="M15.5 12.3c1.2-1.7 3-2.7 3.7-2.7s2.6 1 3.7 2.7V15" />
    </svg>
  );
}