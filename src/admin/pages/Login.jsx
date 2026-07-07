function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 6.5h16v11H4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="m5.5 8 6.5 5 6.5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7.5 10V8.4a4.5 4.5 0 0 1 9 0V10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <rect
        x="6.5"
        y="10"
        width="11"
        height="9.5"
        rx="1.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M12 13.7v2.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

function UserAvatar() {
  return (
    <div
      aria-hidden="true"
      className="relative mb-5 h-32 w-32 sm:mb-6 sm:h-36 sm:w-36"
    >
      <div className="absolute left-1/2 top-3 h-11 w-11 -translate-x-1/2 rounded-full border-[3px] border-white/95" />
      <div className="absolute bottom-3 left-1/2 h-14 w-20 -translate-x-1/2 rounded-[52px_52px_12px_12px] border-[3px] border-t-0 border-white/95" />
    </div>
  )
}

function LoginPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#43b8e4_0%,#63c0b3_54%,#a8c373_100%)] px-4 py-8 text-white">
      <section
        className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-[570px] flex-col items-center justify-center"
        aria-labelledby="login-title"
      >
        <UserAvatar />

        <div className="w-full max-w-[360px] bg-[#1c8f9acc] px-7 py-8 shadow-[0_24px_50px_rgba(0,0,0,0.16)] sm:px-8">
          <h1 id="login-title" className="sr-only">
            Admin Login
          </h1>

          <form className="grid gap-5">
            <label className="grid grid-cols-[24px_1fr] items-center gap-3 text-white/90">
              <span className="grid h-6 w-6 place-items-center" aria-hidden="true">
                <MailIcon />
              </span>
              <input
                type="email"
                name="email"
                placeholder="Email ID"
                className="h-10 w-full border-0 border-b-2 border-white/45 bg-transparent text-[13px] tracking-[0.2px] text-white outline-none placeholder:text-white/70 focus:border-white"
              />
            </label>

            <label className="grid grid-cols-[24px_1fr] items-center gap-3 text-white/90">
              <span className="grid h-6 w-6 place-items-center" aria-hidden="true">
                <LockIcon />
              </span>
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="h-10 w-full border-0 border-b-2 border-white/45 bg-transparent text-[13px] tracking-[0.2px] text-white outline-none placeholder:text-white/70 focus:border-white"
              />
            </label>

            <div className="mt-1 flex flex-col justify-between gap-3 text-xs text-white/85 sm:flex-row sm:items-center">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-white" />
                <span>Remember me</span>
              </label>

              <a href="/" onClick={(event) => event.preventDefault()} className="text-white/80 hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="mt-1 h-10 w-full bg-[#2f9b8f] text-sm font-bold tracking-[2px] text-white transition hover:-translate-y-0.5 hover:bg-[#279084] hover:shadow-lg"
            >
              LOGIN
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
