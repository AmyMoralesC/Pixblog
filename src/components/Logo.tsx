/** The "P" of Pixblog drawn in pixels. Same drawing as src/app/icon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <circle cx="32" cy="32" r="32" fill="#e11d48" />
      <path d="M20 14h20v6h6v14h-6v6H28v10h-8zM28 21v12h9V21z" fill="#fff" fillRule="evenodd" />
      <path d="M42 44h6v6h-6z" fill="#fff" />
    </svg>
  );
}
