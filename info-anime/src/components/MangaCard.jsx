import React from 'react'

const MangaCard = ({ manga, isFavorite, toggleFavorite, openModal }) => {
  return (
    <div className="anime-card">
      <div className="anime-image">
        <img 
          src={manga.images.jpg.large_image_url} 
          alt={manga.title}
          loading="lazy"
          onClick={openModal}
        />
        <div className="anime-rank">#{manga.rank}</div>
        <button 
          className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(manga)
          }}
          title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="anime-info">
        <h3 className="anime-title" onClick={openModal}>
          {manga.title}
        </h3>
        <p className="anime-synopsis">
          {manga.synopsis?.length > 150 
            ? manga.synopsis.substring(0, 150) + '...' 
            : manga.synopsis
          }
        </p>
        
        <div className="anime-details">
          <span className="anime-score">
            ⭐ {manga.score}
          </span>
          <span className="anime-year">
            {manga.year || 'N/A'}
          </span>
        </div>
        
        <div className="anime-genres">
          {manga.genres?.slice(0, 3).map((genre) => (
            <span key={genre.mal_id} className="genre-tag">
              {genre.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MangaCard