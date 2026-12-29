export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <div className="h-9 w-56 rounded-xl bg-white/[0.06]" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-28 rounded-2xl border border-white/10 bg-[#0B1222]"
          />
        ))}
      </div>
      <div className="h-72 rounded-2xl border border-white/10 bg-[#0B1222]" />
    </div>
  );
}
