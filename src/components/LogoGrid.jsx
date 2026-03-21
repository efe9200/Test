function LogoGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => (
        <div
          key={item}
          className="flex min-h-20 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-5 text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-400"
        >
          {item}
        </div>
      ))}
    </div>
  )
}

export default LogoGrid
