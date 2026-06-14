export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-[18px] tracking-tight ${className}`}>
      <span className="text-black">Yield</span>
      <span className="text-green">maxxer</span>
    </span>
  );
}
