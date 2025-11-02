import React, { useEffect, useState } from 'react'

declare global {
  interface Window {
    netlifyIdentity: any
  }
}

const AdminLogin: React.FC = () => {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    console.log('AdminLogin mounted, checking netlifyIdentity...', window.netlifyIdentity)
    if (window.netlifyIdentity) {
      console.log('netlifyIdentity found, setting up listeners')
      window.netlifyIdentity.on('init', (user: any) => {
        console.log('Identity initialized, user:', user)
        setUser(user)
      })

      window.netlifyIdentity.on('login', (user: any) => {
        console.log('User logged in:', user)
        setUser(user)
        window.location.href = '/admin/'
      })

      window.netlifyIdentity.on('logout', () => {
        console.log('User logged out')
        setUser(null)
      })
    } else {
      console.log('netlifyIdentity NOT found on window')
    }
  }, [])

  const handleLogin = () => {
    console.log('Login button clicked')
    if (window.netlifyIdentity) {
      console.log('Opening netlifyIdentity widget...')
      window.netlifyIdentity.open()
    } else {
      console.log('netlifyIdentity not available, redirecting to /admin/')
      // Fallback: redirect to admin page directly
      window.location.href = '/admin/'
    }
  }

  const handleLogout = () => {
    if (window.netlifyIdentity) {
      window.netlifyIdentity.logout()
    }
  }

  const goToAdmin = () => {
    window.location.href = '/admin/'
  }

  return (
    <div className="admin-login">
      {user ? (
        <div className="admin-login-logged-in">
          <p className="admin-login-text">
            Logged in as: <strong>{user.email}</strong>
          </p>
          <button onClick={goToAdmin} className="admin-login-btn admin-btn">
            Go to Admin Panel
          </button>
          <button onClick={handleLogout} className="admin-login-btn logout-btn">
            Logout
          </button>
        </div>
      ) : (
        <button onClick={handleLogin} className="admin-login-btn login-btn">
          <span style={{ fontSize: '1.1em', marginRight: '0.5rem' }}>✨</span>
          Owner Portal
        </button>
      )}
    </div>
  )
}

export default AdminLogin
