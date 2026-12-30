export default function Loading() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-[#141413] text-[#F5F1EA]"
      role="status"
      aria-label="Loading"
    >
      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#E61D24]" />
        <span>Loading</span>
      </div>
    </div>
  );
}
