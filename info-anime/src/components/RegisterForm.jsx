import React, { useState } from 'react'

const RegisterForm = ({ onRegister, onClose, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [registerError, setRegisterError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setRegisterError('')
    
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setRegisterError('Por favor completa todos los campos')
      return
    }
    
    if (formData.password !== formData.confirmPassword) {
      setRegisterError('Las contraseñas no coinciden')
      return
    }
    
    if (formData.password.length < 6) {
      setRegisterError('La contraseña debe tener al menos 6 caracteres')
      return
    }
    
    onRegister(formData, setRegisterError)
  }

  return (
    <div className="auth-overlay">
      <div className="auth-modal">
        <button className="auth-close" onClick={onClose}>×</button>
        <h2>Registrarse</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="register-name">Nombre:</label>
            <input
              type="text"
              id="register-name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Tu nombre"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="register-email">Email:</label>
            <input
              type="email"
              id="register-email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="tu@email.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="register-password">Contraseña:</label>
            <input
              type="password"
              id="register-password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Tu contraseña (mínimo 6 caracteres)"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="register-confirm">Confirmar Contraseña:</label>
            <input
              type="password"
              id="register-confirm"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              placeholder="Confirma tu contraseña"
              required
            />
          </div>
          {registerError && <p className="auth-error">{registerError}</p>}
          <button type="submit" className="auth-btn">Registrarse</button>
        </form>
        <p className="auth-switch">
          ¿Ya tienes cuenta? 
          <button onClick={onSwitchToLogin}>
            Inicia sesión aquí
          </button>
        </p>
      </div>
    </div>
  )
}

export default RegisterForm
