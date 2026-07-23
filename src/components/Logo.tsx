export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="10" stroke="#F08200" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="5.5" stroke="#F08200" strokeWidth="1.6" opacity="0.55" />
      <circle cx="12" cy="12" r="2" fill="#F08200" />
    </svg>
  );
}
