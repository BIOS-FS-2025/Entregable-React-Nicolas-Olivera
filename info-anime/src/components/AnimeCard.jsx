import React from 'react'

const AnimeCard = ({ anime, isFavorite, toggleFavorite, openModal }) => {
  return (
    <div className="anime-card">
      <div className="anime-image">
        <img 
          src={anime.images.jpg.large_image_url} 
          alt={anime.title}
          loading="lazy"
          onClick={openModal}
        />
        <div className="anime-rank">#{anime.rank}</div>
        <button 
          className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(anime)
          }}
          title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="anime-info">
        <h3 className="anime-title" onClick={openModal}>
          {anime.title}
        </h3>
        <p className="anime-synopsis">
          {anime.synopsis?.length > 150 
            ? anime.synopsis.substring(0, 150) + '...' 
            : anime.synopsis
          }
        </p>
        
        <div className="anime-details">
          <span className="anime-score">
            ⭐ {anime.score}
          </span>
          <span className="anime-year">
            {anime.year || 'N/A'}
          </span>
        </div>
        
        <div className="anime-genres">
          {anime.genres?.slice(0, 3).map((genre) => (
            <span key={genre.mal_id} className="genre-tag">
              {genre.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AnimeCard
