import './Login.css'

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
    <div className="login-avatar" aria-hidden="true">
      <div className="login-avatar__head" />
      <div className="login-avatar__body" />
    </div>
  )
}

function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <UserAvatar />

        <div className="login-panel">
          <h1 id="login-title" className="sr-only">
            Admin Login
          </h1>

          <form className="login-form">
            <label className="login-field">
              <span className="login-field__icon" aria-hidden="true">
                <MailIcon />
              </span>
              <input type="email" name="email" placeholder="Email ID" />
            </label>

            <label className="login-field">
              <span className="login-field__icon" aria-hidden="true">
                <LockIcon />
              </span>
              <input type="password" name="password" placeholder="Password" />
            </label>

            <div className="login-options">
              <label className="login-remember">
                <input type="checkbox" defaultChecked />
                <span>Remember me</span>
              </label>

              <a href="/" onClick={(event) => event.preventDefault()}>
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="login-button">
              LOGIN
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
