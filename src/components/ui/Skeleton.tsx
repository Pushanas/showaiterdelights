export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white border border-[#33201B]/10 rounded-xl overflow-hidden animate-pulse"
    >
      <div className="aspect-[4/3] bg-[#F2EAE0]" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-24 bg-[#F2EAE0] rounded" />
        <div className="h-5 w-3/4 bg-[#F2EAE0] rounded" />
        <div className="h-3.5 w-full bg-[#FAF6F0] rounded" />
        <div className="h-3.5 w-5/6 bg-[#FAF6F0] rounded" />
        <div className="pt-3 border-t border-[#33201B]/8 flex justify-between items-center">
          <div className="h-5 w-20 bg-[#F2EAE0] rounded" />
          <div className="h-9 w-28 bg-[#F2EAE0] rounded" />
        </div>
      </div>
    </div>
  );
}
