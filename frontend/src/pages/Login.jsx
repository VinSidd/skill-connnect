
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()

    if (!email || !password) {
      alert('Please fill in all fields')
      return
    }

    alert('Login functionality will be connected to the backend soon!')
  }

  return (
    <div className="auth-page">

      <nav className="navbar">
        <Link to="/" className="logo">
          SkillConnect
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
        </div>
      </nav>

      <div className="auth-container">

        <div className="auth-card">

          <div className="auth-icon">🎓</div>

          <h1>Welcome Back!</h1>

          <p>Login to continue learning with SkillConnect</p>

          <form onSubmit={handleLogin}>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit" className="auth-button">
              Login
            </button>

          </form>

          <p className="auth-footer">
            Don't have an account?{' '}
            <Link to="/signup">Sign Up</Link>
          </p>

          <Link to="/" className="back-link">
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  )
}

export default Login
