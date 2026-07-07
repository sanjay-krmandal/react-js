function Header() {
  return (
    <header className="flex items-start justify-between gap-5 px-1 pb-6 max-lg:flex-col">
      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-500">
          Global Assure
        </p>
        <h1 className="m-0 text-[34px] font-semibold leading-none tracking-tight text-brand-900">
          Emergency Assistance Dashboard
        </h1>
        <span className="mt-2 block text-sm text-slate-500">
          Static overview based on website services, support pages, and trust signals
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 max-lg:justify-start">
        <button
          type="button"
          className="h-[42px] rounded-[14px] border border-[#ece7fb] bg-white px-4 text-sm text-slate-500 shadow-[0_10px_20px_rgba(42,17,89,0.06)]"
        >
          24x7 Support
        </button>
        <button
          type="button"
          aria-label="Notifications"
          className="relative grid h-[42px] w-[42px] place-items-center rounded-[14px] border border-[#ece7fb] bg-white shadow-[0_10px_20px_rgba(42,17,89,0.06)]"
        >
          <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-500 px-1 text-[11px] font-bold text-white">
            3
          </span>
        </button>
        <button
          type="button"
          className="flex h-[54px] items-center gap-3 rounded-[18px] border border-[#ece7fb] bg-white px-3 pr-4 shadow-[0_10px_20px_rgba(42,17,89,0.06)]"
        >
          <div
            className="grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(180deg,#f2c28c,#d16b50)] text-xs font-extrabold text-white"
            aria-hidden="true"
          >
            GA
          </div>
          <div>
            <strong className="block text-sm font-semibold text-brand-900">Global Assure</strong>
            <small className="text-slate-500">Admin</small>
          </div>
        </button>
      </div>
    </header>
  )
}

export default Header
