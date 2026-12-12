export default function Loading() {
  return (
    <div className="grid min-h-[70vh] place-items-center pt-24" role="status" aria-label="Loading">
      <div className="grid grid-cols-3 gap-1.5">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="size-2 animate-pulse-dot rounded-full bg-fg" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>
    </div>
  );
}
