export function ProductSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-gold/30 bg-cream animate-pulse">
      <div className="aspect-square bg-sand" />
      <div className="p-4 space-y-3">
        <div className="h-3.5 w-24 bg-sand rounded" />
        <div className="h-5 w-4/5 bg-sand rounded" />
        <div className="h-4 w-28 bg-sand rounded pt-2" />
      </div>
    </div>
  );
}
