import React from 'react'

const HomePage = ({ isAuthenticated, setShowRegister, setShowLogin }) => {
  return (
    <div className="home-section">
      <div className="hero-section">
        <h1>🎌 Bienvenido a AnimeHub</h1>
        <p>Tu portal definitivo para explorar el mundo del anime y manga</p>
        
        <div className="hero-features">
          <div className="feature-card">
            <div className="feature-icon">📺</div>
            <h3>Top Anime</h3>
            <p>Descubre los mejores animes según AniList</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Favoritos</h3>
            <p>Guarda tus animes favoritos</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Búsqueda Avanzada</h3>
            <p>Encuentra exactamente lo que buscas</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Cuenta Personal</h3>
            <p>Guarda tus favoritos y preferencias</p>
          </div>
        </div>
        
        {!isAuthenticated && (
          <div className="cta-buttons">
            <button onClick={() => setShowRegister(true)} className="cta-btn primary">
              Comenzar Ahora
            </button>
            <button onClick={() => setShowLogin(true)} className="cta-btn secondary">
              Ya tengo cuenta
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage
