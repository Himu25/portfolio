export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-[var(--paper)]" role="status">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--line)] border-t-[var(--accent)]" />
      <span className="sr-only">Loading portfolio</span>
    </div>
  );
}
