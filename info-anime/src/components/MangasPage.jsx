import React from 'react'
import MangaCard from './MangaCard'
import MangaFilters from './MangaFilters'
import MangaModal from './MangaModal'

const MangasPage = ({
  isAuthenticated,
  loading,
  error,
  filteredMangas,
  mangas,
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
  fetchTopManga,
  selectedManga,
  setSelectedManga,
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
        <p>Necesitas iniciar sesión para acceder a la sección de manga.</p>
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
        <p>Cargando mangas...</p>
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
        <button onClick={fetchTopManga} className="retry-btn">Reintentar</button>
      </div>
    )
  }

  return (
    <div className="manga-section">
      <div className="section-header">
        <h2>📚 Top Manga</h2>
        <p>Los mejores mangas según AniList</p>
      </div>
      
      <MangaFilters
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
        filteredMangas={filteredMangas}
        clearFilters={clearFilters}
      />

      <div className="manga-grid">
        {filteredMangas.map((manga) => (
          <MangaCard
            key={manga.mal_id}
            manga={manga}
            isFavorite={isFavorite(manga)}
            toggleFavorite={toggleFavorite}
            openModal={() => {
              setSelectedManga(manga)
              setShowModal(true)
            }}
          />
        ))}
      </div>

      {filteredMangas.length === 0 && (
        <div className="no-results">
          <h3>No se encontraron resultados</h3>
          <p>
            {showFavorites 
              ? 'No tienes mangas en favoritos. ¡Agrega algunos desde la lista principal!' 
              : 'Intenta ajustar los filtros o la búsqueda'
            }
          </p>
          {showFavorites && (
            <button 
              onClick={() => setShowFavorites(false)} 
              className="back-to-all-btn"
            >
              Ver todos los mangas
            </button>
          )}
        </div>
      )}

      {showModal && selectedManga && (
        <MangaModal
          manga={selectedManga}
          isFavorite={isFavorite(selectedManga)}
          toggleFavorite={toggleFavorite}
          onClose={() => {
            setShowModal(false)
            setSelectedManga(null)
          }}
        />
      )}
    </div>
  )
}

export default MangasPage