import React, { useState } from 'react'

const LoginForm = ({ onLogin, onClose, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [loginError, setLoginError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoginError('')
    
    if (!formData.email || !formData.password) {
      setLoginError('Por favor completa todos los campos')
      return
    }
    
    onLogin(formData, setLoginError)
  }

  return (
    <div className="auth-overlay">
      <div className="auth-modal">
        <button className="auth-close" onClick={onClose}>×</button>
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="login-email">Email:</label>
            <input
              type="email"
              id="login-email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="tu@email.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Contraseña:</label>
            <input
              type="password"
              id="login-password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Tu contraseña"
              required
            />
          </div>
          {loginError && <p className="auth-error">{loginError}</p>}
          <button type="submit" className="auth-btn">Iniciar Sesión</button>
        </form>
        <p className="auth-switch">
          ¿No tienes cuenta? 
          <button onClick={onSwitchToRegister}>
            Regístrate aquí
          </button>
        </p>
      </div>
    </div>
  )
}

export default LoginForm
