import Sidebar from '../components/Sidebar.jsx'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

const overviewCards = [
  { title: 'Customers Assisted', value: '10M+', delta: '10M', note: 'Customers assisted across India' },
  {
    title: 'Pin Codes Covered',
    value: '19K+',
    delta: '19K',
    note: 'Coverage across cities, highways, and towns',
  },
  {
    title: 'Verified Providers',
    value: '10K+',
    delta: '10K',
    note: 'On-ground service providers across the network',
  },
  { title: 'Avg. Response Time', value: '10s', delta: '10s', note: 'Average call response time' },
]

const serviceCards = [
  {
    name: 'Roadside Assistance',
    summary:
      'Towing, flat tyre support, battery jump-start, fuel delivery, accident recovery, and key loss help.',
    accent: '24x7 Across India',
  },
  {
    name: 'Health Assistance',
    summary:
      'Doctor teleconsultation, diagnostics, medicine delivery, ambulance coordination, and elderly care.',
    accent: 'Family Support',
  },
  {
    name: 'Extended Warranty',
    summary:
      'Up to 4 years of post-manufacturer protection for appliances like ACs, fridges, TVs, and more.',
    accent: 'Post-Warranty Cover',
  },
  {
    name: 'Wallet & Cyber',
    summary:
      'Protection from card fraud, phishing, hacking, SIM duplication, and identity theft incidents.',
    accent: 'Digital Safety',
  },
]

const assistanceServices = [
  {
    title: 'Travel Protection',
    text: 'Support for delays, medical referrals, lost documents, cab arrangement, and hotel assistance.',
  },
  {
    title: 'Cycle Protection',
    text: 'Dedicated protection flow for cycle-related assistance and support journeys.',
  },
  {
    title: 'Electric Vehicle RSA',
    text: 'Roadside assistance aligned with EV-related breakdown and support needs.',
  },
]

const trustStats = [
  { label: 'Happy Customers', value: '98.9%' },
  { label: 'On Ground Providers', value: '10K+' },
  { label: 'Call Response', value: '10 sec' },
]

const faqs = [
  'How quickly will I get roadside assistance after requesting help?',
  'What services are included in Roadside Assistance?',
  'How can I access teleconsultation and health services?',
  'What does Wallet Protection help with if I lose my wallet?',
]

function DashboardCard({ title, value, delta, note }) {
  return (
    <article className="rounded-[22px] border border-[#ece8fb] bg-white/95 p-4 shadow-soft">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="m-0 text-sm text-slate-500">{title}</p>
          <strong className="mt-1 block text-[30px] font-semibold text-brand-600">{value}</strong>
        </div>
        <div
          aria-hidden="true"
          className="grid h-14 w-14 place-items-center rounded-full border-[6px] border-brand-100 text-brand-600"
        >
          <span className="text-[13px] font-extrabold">{delta}</span>
        </div>
      </div>
      <div className="mt-4 h-14 w-full rounded-[16px] bg-[linear-gradient(90deg,rgba(236,60,36,0.06),rgba(236,60,36,0.01))]">
        <svg viewBox="0 0 160 50" className="h-full w-full" aria-hidden="true">
          <path
            d="M2 38 C18 34, 28 14, 42 20 S70 42, 82 31 S108 8, 122 18 S142 13, 158 6"
            fill="none"
            stroke="#ec3c24"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <small className="m-0 mt-3 block text-sm text-slate-500">{note}</small>
    </article>
  )
}

function Dashboard() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-[linear-gradient(180deg,#f8f7ff_0%,#f6f5fb_100%)] xl:flex-row">
      <Sidebar />

      <div className="min-w-0 flex-1 p-6">
        <Header />

        <section className="grid gap-[18px]">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
            {overviewCards.map((card) => (
              <DashboardCard key={card.title} {...card} />
            ))}
          </div>

          <section className="rounded-[22px] border border-[#ece8fb] bg-white/95 p-4 shadow-soft">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="m-0 text-[18px] font-semibold text-slate-800">Core Services & Assistance</h2>
              <button
                type="button"
                className="h-9 rounded-xl border border-[#ede8fc] bg-[#faf9ff] px-4 text-sm text-slate-500"
              >
                View Services
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
              {serviceCards.map((service) => (
                <article
                  key={service.name}
                  className="rounded-[18px] border border-[#f0ebfd] bg-[#fbfaff] p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-[14px] bg-[linear-gradient(180deg,#ff8a7a,#ec3c24)] font-extrabold text-white">
                      {service.name.slice(0, 1)}
                    </div>
                    <span className="rounded-full bg-[#ffeceb] px-2.5 py-1 text-xs font-semibold text-[#ec3c24]">
                      {service.accent}
                    </span>
                  </div>
                  <strong className="block text-sm font-semibold text-slate-800">{service.name}</strong>
                  <p className="mt-2 text-sm text-slate-500">{service.summary}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_1fr]">
            <article className="rounded-[22px] border border-[#ece8fb] bg-white/95 p-4 shadow-soft">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="m-0 text-[18px] font-semibold text-slate-800">
                  24x7 Emergency Assistance Coverage
                </h2>
                <button
                  type="button"
                  className="h-9 rounded-xl border border-[#ede8fc] bg-[#faf9ff] px-4 text-sm text-slate-500"
                >
                  Across India
                </button>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {assistanceServices.map((service, index) => (
                  <article
                    key={service.title}
                    className="rounded-[18px] border border-[#f0ebfd] bg-[#fbfaff] p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-[linear-gradient(180deg,#ff8a7a,#ec3c24)] text-sm font-extrabold text-white">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <span className="rounded-full bg-[#ffeceb] px-2.5 py-1 text-xs font-semibold text-[#ec3c24]">
                        24x7
                      </span>
                    </div>
                    <h3 className="m-0 text-sm font-semibold text-slate-800">{service.title}</h3>
                    <p className="mt-2 text-sm text-slate-500">{service.text}</p>
                  </article>
                ))}
              </div>
            </article>

            <article className="rounded-[22px] border border-[#ece8fb] bg-white/95 p-4 shadow-soft">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="m-0 text-[18px] font-semibold text-slate-800">Trust Metrics & Offices</h2>
                <button
                  type="button"
                  className="h-9 rounded-xl border border-[#ede8fc] bg-[#faf9ff] px-4 text-sm text-slate-500"
                >
                  Global Coverage
                </button>
              </div>
              <div className="grid gap-3">
                <div className="grid grid-cols-3 gap-3">
                  {trustStats.map((stat) => (
                    <article
                      key={stat.label}
                      className="rounded-[18px] border border-[#f0ebfd] bg-[#fbfaff] p-4"
                    >
                      <strong className="block text-[28px] font-semibold text-brand-600">
                        {stat.value}
                      </strong>
                      <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                    </article>
                  ))}
                </div>

                <div className="rounded-[18px] border border-[#f0ebfd] bg-[#fbfaff] p-4">
                  <h3 className="m-0 text-sm font-semibold text-slate-800">Head Office</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    5th Floor, Tower-A, BPTP Park Centra Building, Sector-30, Gurugram-122001 (Haryana)
                  </p>
                </div>

                <div className="rounded-[18px] border border-[#f0ebfd] bg-[#fbfaff] p-4">
                  <h3 className="m-0 text-sm font-semibold text-slate-800">Regional Offices</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Mumbai Office - Solitaire Corporate Park, Andheri East
                    <br />
                    Kochi Office - Infra Futura, Thrikkakara Kakkanad
                  </p>
                </div>
              </div>
            </article>
          </section>

         
        </section>

        <Footer />
      </div>
    </main>
  )
}

export default Dashboard
