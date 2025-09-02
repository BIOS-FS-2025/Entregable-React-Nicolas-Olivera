import React from 'react'

const AnimeModal = ({ anime, isFavorite, toggleFavorite, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <img 
            src={anime.images.jpg.large_image_url} 
            alt={anime.title}
            className="modal-image"
          />
          <div className="modal-title-section">
            <h2>{anime.title}</h2>
            {anime.title_english && (
              <h3>{anime.title_english}</h3>
            )}
            <div className="modal-rank">Ranking #{anime.rank}</div>
            <button 
              className={`modal-favorite-btn ${isFavorite ? 'favorited' : ''}`}
              onClick={() => toggleFavorite(anime)}
              title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            >
              {isFavorite ? '❤️ En favoritos' : '🤍 Agregar a favoritos'}
            </button>
          </div>
        </div>
        
        <div className="modal-body">
          <div className="modal-stats">
            <div className="stat-item">
              <span className="stat-label">Puntuación:</span>
              <span className="stat-value">⭐ {anime.score}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Año:</span>
              <span className="stat-value">{anime.year || 'N/A'}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Episodios:</span>
              <span className="stat-value">{anime.episodes || 'N/A'}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Estado:</span>
              <span className="stat-value">{anime.status}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Tipo:</span>
              <span className="stat-value">{anime.type}</span>
            </div>
          </div>
          
          <div className="modal-synopsis">
            <h4>Sinopsis</h4>
            <p>{anime.synopsis || 'Sinopsis no disponible.'}</p>
          </div>
          
          <div className="modal-genres">
            <h4>Géneros</h4>
            <div className="genre-list">
              {anime.genres?.map((genre) => (
                <span key={genre.mal_id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>
          </div>
          
          {anime.studios && anime.studios.length > 0 && (
            <div className="modal-studios">
              <h4>Estudios</h4>
              <div className="studio-list">
                {anime.studios.map((studio) => (
                  <span key={studio.mal_id} className="studio-tag">
                    {studio.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnimeModal
