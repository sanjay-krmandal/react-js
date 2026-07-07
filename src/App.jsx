import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import AdminLoginPage from './admin/pages/Login.jsx'
import AdminDashboardPage from './admin/pages/Dashboard.jsx'

function StarterHome() {
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center gap-8 px-6 py-12">
        <div className="relative h-56 w-56">
          <img src={heroImg} className="absolute inset-0 m-auto w-36 opacity-90" alt="" />
          <img src={reactLogo} className="absolute left-8 top-10 w-12 opacity-90" alt="React logo" />
          <img src={viteLogo} className="absolute right-8 bottom-8 w-11 opacity-90" alt="Vite logo" />
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900">Get started</h1>
          <p className="mt-3 text-slate-600">
            Edit <code className="rounded bg-slate-200 px-2 py-1 text-sm">src/App.jsx</code> and
            save to test <code className="rounded bg-slate-200 px-2 py-1 text-sm">HMR</code>
          </p>
        </div>

        <button
          type="button"
          className="rounded-lg border border-transparent bg-brand-500 px-4 py-2 font-medium text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-600"
          onClick={() => setCount((value) => value + 1)}
        >
          Count is {count}
        </button>

        <div className="grid w-full gap-4 border-t border-slate-200 pt-8 md:grid-cols-2">
          <a
            href="https://vite.dev/"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5"
          >
            <h2 className="text-xl font-semibold">Documentation</h2>
            <p className="mt-2 text-sm text-slate-600">Your questions, answered</p>
          </a>
          <a
            href="https://react.dev/"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5"
          >
            <h2 className="text-xl font-semibold">React</h2>
            <p className="mt-2 text-sm text-slate-600">Learn more</p>
          </a>
        </div>
      </section>
    </main>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/admin/login') {
    return <AdminLoginPage />
  }

  if (path === '/admin/dashboard') {
    return <AdminDashboardPage />
  }

  return <StarterHome />
}

export default App
