/** Realistic business dashboard UI inside a laptop frame — not a generic AI illustration. */
export default function EnterpriseDashboardMockup() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
      <div className="rounded-t-xl bg-slate-800 px-3 pt-2 pb-1 shadow-2xl">
        <div className="flex gap-1.5 mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
        </div>
        <div className="rounded-lg overflow-hidden bg-white border border-slate-200/80 shadow-inner">
          <div className="flex min-h-[280px] sm:min-h-[320px]">
            <aside className="w-[22%] min-w-[3.5rem] bg-cv-navy text-white p-2 sm:p-3 flex flex-col gap-2">
              <div className="text-[8px] sm:text-[10px] font-bold tracking-wide opacity-90">CodeVente</div>
              <nav className="space-y-1 text-[7px] sm:text-[9px] text-white/80">
                {["Overview", "Sales", "Orders", "Customers", "Reports"].map((item, i) => (
                  <div
                    key={item}
                    className={`px-1.5 py-1 rounded ${i === 0 ? "bg-cv-blue text-white" : ""}`}
                  >
                    {item}
                  </div>
                ))}
              </nav>
            </aside>
            <div className="flex-1 p-3 sm:p-4 bg-slate-50">
              <p className="text-[10px] sm:text-xs font-semibold text-cv-text mb-0.5">Business overview</p>
              <p className="text-[8px] sm:text-[10px] text-cv-muted mb-3">Today&apos;s snapshot</p>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {[
                  { label: "Total sales", value: "PKR 425,000" },
                  { label: "Orders", value: "128" },
                  { label: "Customers", value: "342" },
                  { label: "Revenue (MTD)", value: "PKR 1.2M" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-md bg-white border border-slate-200/90 p-2">
                    <p className="text-[7px] sm:text-[8px] text-cv-muted">{stat.label}</p>
                    <p className="text-[9px] sm:text-[11px] font-bold text-cv-text">{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-md bg-white border border-slate-200/90 p-2 h-20 sm:h-24 flex items-end gap-1">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-cv-blue/80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-3 sm:h-4 bg-gradient-to-b from-slate-700 to-slate-800 rounded-b-lg mx-[8%] shadow-xl" aria-hidden />
    </div>
  );
}