import React from 'react'
import iconoTopAnime from '../assets/icono top-anime.png';

const Navbar = ({ 
  currentSection, 
  setCurrentSection, 
  showMobileMenu, 
  setShowMobileMenu, 
  isAuthenticated, 
  user, 
  handleLogout, 
  setShowLogin, 
  setShowRegister 
}) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1> <img src={iconoTopAnime} alt="Icono Top Anime" className="icono-top-anime"/> AnimeHub</h1>
        </div>
        
        <div className={`navbar-menu ${showMobileMenu ? 'active' : ''}`}>
          <button 
            className={`nav-link ${currentSection === 'inicio' ? 'active' : ''}`}
            onClick={() => {
              setCurrentSection('inicio')
              setShowMobileMenu(false)
            }}
          >
            🏠 Inicio
          </button>
          <button 
            className={`nav-link ${currentSection === 'anime' ? 'active' : ''}`}
            onClick={() => {
              setCurrentSection('anime')
              setShowMobileMenu(false)
            }}
          >
            📺 Anime
          </button>
          <button 
            className={`nav-link ${currentSection === 'mangas' ? 'active' : ''}`}
            onClick={() => {
              setCurrentSection('mangas')
              setShowMobileMenu(false)
            }}
          >
            📚 Mangas
          </button>
        </div>
        
        <div className="navbar-auth">
          {isAuthenticated ? (
            <div className="user-menu">
              <img src={user.avatar} alt={user.name} className="user-avatar" />
              <span className="user-name">{user.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <button onClick={() => setShowLogin(true)} className="auth-btn-nav">
                Iniciar Sesión
              </button>
              <button onClick={() => setShowRegister(true)} className="auth-btn-nav register">
                Registrarse
              </button>
            </div>
          )}
        </div>
        
        <button 
          className="mobile-menu-btn"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
