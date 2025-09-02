import React from 'react'

const MangaModal = ({ manga, isFavorite, toggleFavorite, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <img 
            src={manga.images.jpg.large_image_url} 
            alt={manga.title}
            className="modal-image"
          />
          <div className="modal-title-section">
            <h2>{manga.title}</h2>
            {manga.title_english && (
              <h3>{manga.title_english}</h3>
            )}
            <div className="modal-rank">Ranking #{manga.rank}</div>
            <button 
              className={`modal-favorite-btn ${isFavorite ? 'favorited' : ''}`}
              onClick={() => toggleFavorite(manga)}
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
              <span className="stat-value">⭐ {manga.score}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Año:</span>
              <span className="stat-value">{manga.year || 'N/A'}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Capítulos:</span>
              <span className="stat-value">{manga.chapters || 'N/A'}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Estado:</span>
              <span className="stat-value">{manga.status}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Tipo:</span>
              <span className="stat-value">{manga.type}</span>
            </div>
          </div>
          
          <div className="modal-synopsis">
            <h4>Sinopsis</h4>
            <p>{manga.synopsis || 'Sinopsis no disponible.'}</p>
          </div>
          
          <div className="modal-genres">
            <h4>Géneros</h4>
            <div className="genre-list">
              {manga.genres?.map((genre) => (
                <span key={genre.mal_id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>
          </div>
          
          {manga.authors && manga.authors.length > 0 && (
            <div className="modal-studios">
              <h4>Autores</h4>
              <div className="studio-list">
                {manga.authors.map((author) => (
                  <span key={author.mal_id} className="studio-tag">
                    {author.name}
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

export default MangaModal