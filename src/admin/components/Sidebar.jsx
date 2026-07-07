const menuGroups = [
  
  {
    title: 'Services',
    items: [
      'Roadside Assistance',
      'Health Assistance',
      'Extended Warranty',
      'Wallet Protection',
      'Travel Protection',
      'Cycle Protection',
      'Electric Vehicle RSA',
    ],
  },
  {
    title: 'Support',
    items: ['Contact Us', 'Testimonials', 'FAQs', 'Buy Now / Plans'],
  },
]

function Sidebar() {
  return (
    <aside className="flex w-[280px] flex-col gap-5 bg-[linear-gradient(180deg,rgba(236,60,36,0.98),rgba(196,42,22,0.98))] px-4 py-5 text-[#fff4f1] shadow-[inset_-1px_0_0_rgba(255,255,255,0.08)] max-xl:w-full">
      <div className="flex items-center gap-3 px-1 pb-2">
        <div className="grid h-10 w-10 place-items-center rounded-[12px] bg-[linear-gradient(180deg,#ff8a7a,#ec3c24)] text-2xl font-extrabold text-white shadow-[0_10px_24px_rgba(92,16,16,0.25)]">
          G
        </div>
        <div>
          <strong className="block text-xl leading-none">Global Assure</strong>
          <span className="mt-1 block text-xs text-white/75">
            Emergency Assistance Services
          </span>
        </div>
      </div>

      <nav className="grid gap-4" aria-label="Admin menu">
        {menuGroups.map((group) => (
          <div key={group.title} className="grid gap-2">
            <p className="px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
              {group.title}
            </p>
            {group.items.map((item, index) => (
              <a
                href="/admin/dashboard"
                key={item}
                className={`flex items-center gap-3 rounded-[14px] px-3.5 py-3 text-sm text-white/90 transition hover:translate-x-0.5 hover:bg-white/10 hover:text-white ${
                  group.title === 'Company' && index === 0 ? 'bg-white/16 text-white' : ''
                }`}
                onClick={(event) => event.preventDefault()}
              >
                <span
                  className="h-2.5 w-2.5 flex-none rounded-full bg-white/60 shadow-[0_0_0_4px_rgba(255,255,255,0.08)]"
                  aria-hidden="true"
                />
                {item}
              </a>
            ))}
          </div>
        ))}
      </nav>

      <section className="mt-auto rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.06))] p-4">
        <div
          className="mb-3 grid h-9 w-9 place-items-center rounded-[12px] bg-white/10"
          aria-hidden="true"
        >
          ✦
        </div>
        <h2 className="mb-2 text-lg font-semibold">Buy Now / Plans</h2>
        <p className="mb-4 text-sm text-white/75">
          Explore assistance plans for roadside, health, travel, and protection services.
        </p>
        <button
          type="button"
          className="h-10 w-full rounded-[12px] bg-white font-bold text-[#ec3c24]"
        >
          View Plans
        </button>
      </section>
    </aside>
  )
}

export default Sidebar
