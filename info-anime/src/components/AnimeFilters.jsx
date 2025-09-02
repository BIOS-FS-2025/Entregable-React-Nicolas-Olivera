import React from 'react'

const AnimeFilters = ({
  searchTerm,
  setSearchTerm,
  selectedGenre,
  setSelectedGenre,
  sortBy,
  setSortBy,
  showFavorites,
  setShowFavorites,
  favorites,
  genres,
  filteredAnimes,
  clearFilters
}) => {
  return (
    <div className="filters-section">
      <div className="search-box">
        <input
          type="text"
          placeholder="Buscar anime..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="filters-row">
        <div className="filter-group">
          <label htmlFor="genre-filter">Género:</label>
          <select
            id="genre-filter"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="filter-select"
          >
            <option value="">Todos los géneros</option>
            {genres.map(genre => (
              <option key={genre.mal_id} value={genre.mal_id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="sort-filter">Ordenar por:</label>
          <select
            id="sort-filter"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="rank">Ranking</option>
            <option value="score">Puntuación</option>
            <option value="year">Año</option>
            <option value="title">Título</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Vista:</label>
          <div className="view-toggle">
            <button 
              className={`view-btn ${!showFavorites ? 'active' : ''}`}
              onClick={() => setShowFavorites(false)}
            >
              📺 Todos
            </button>
            <button 
              className={`view-btn ${showFavorites ? 'active' : ''}`}
              onClick={() => setShowFavorites(true)}
            >
              ❤️ Favoritos ({favorites.length})
            </button>
          </div>
        </div>
        
        <button onClick={clearFilters} className="clear-filters-btn">
          Limpiar filtros
        </button>
      </div>
      
      <div className="results-info">
        <p>
          {showFavorites ? 'Mostrando favoritos' : 'Mostrando todos los animes'}: {filteredAnimes.length} resultados
        </p>
      </div>
    </div>
  )
}

export default AnimeFilters
