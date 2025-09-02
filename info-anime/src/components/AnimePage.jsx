import React from 'react'
import AnimeCard from './AnimeCard'
import AnimeFilters from './AnimeFilters'
import AnimeModal from './AnimeModal'

const AnimePage = ({
  isAuthenticated,
  loading,
  error,
  filteredAnimes,
  animes,
  genres,
  searchTerm,
  setSearchTerm,
  selectedGenre,
  setSelectedGenre,
  sortBy,
  setSortBy,
  showFavorites,
  setShowFavorites,
  favorites,
  clearFilters,
  fetchTopAnime,
  selectedAnime,
  setSelectedAnime,
  showModal,
  setShowModal,
  toggleFavorite,
  isFavorite,
  setShowLogin,
  setShowRegister
}) => {
  if (!isAuthenticated) {
    return (
      <div className="auth-required">
        <h2>🔐 Acceso Requerido</h2>
        <p>Necesitas iniciar sesión para acceder a la sección de anime.</p>
        <div className="auth-required-buttons">
          <button onClick={() => setShowLogin(true)} className="auth-btn-nav">
            Iniciar Sesión
          </button>
          <button onClick={() => setShowRegister(true)} className="auth-btn-nav register">
            Registrarse
          </button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando animes...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error">
        <h2>Error</h2>
        <p>{error}</p>
        <div className="error-details">
          <p>Posibles causas:</p>
          <ul>
            <li>Problemas de conectividad a internet</li>
            <li>La API puede estar temporalmente no disponible</li>
            <li>Rate limiting de la API (demasiadas peticiones)</li>
          </ul>
        </div>
        <button onClick={fetchTopAnime} className="retry-btn">Reintentar</button>
      </div>
    )
  }

  return (
    <div className="anime-section">
      <div className="section-header">
        <h2>📺 Top Anime</h2>
        <p>Los mejores animes según AniList</p>
      </div>
      
      <AnimeFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
        sortBy={sortBy}
        setSortBy={setSortBy}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
        favorites={favorites}
        genres={genres}
        filteredAnimes={filteredAnimes}
        clearFilters={clearFilters}
      />

      <div className="anime-grid">
        {filteredAnimes.map((anime) => (
          <AnimeCard
            key={anime.mal_id}
            anime={anime}
            isFavorite={isFavorite(anime)}
            toggleFavorite={toggleFavorite}
            openModal={() => {
              setSelectedAnime(anime)
              setShowModal(true)
            }}
          />
        ))}
      </div>

      {filteredAnimes.length === 0 && (
        <div className="no-results">
          <h3>No se encontraron resultados</h3>
          <p>
            {showFavorites 
              ? 'No tienes animes en favoritos. ¡Agrega algunos desde la lista principal!' 
              : 'Intenta ajustar los filtros o la búsqueda'
            }
          </p>
          {showFavorites && (
            <button 
              onClick={() => setShowFavorites(false)} 
              className="back-to-all-btn"
            >
              Ver todos los animes
            </button>
          )}
        </div>
      )}

      {showModal && selectedAnime && (
        <AnimeModal
          anime={selectedAnime}
          isFavorite={isFavorite(selectedAnime)}
          toggleFavorite={toggleFavorite}
          onClose={() => {
            setShowModal(false)
            setSelectedAnime(null)
          }}
        />
      )}
    </div>
  )
}

export default AnimePage
