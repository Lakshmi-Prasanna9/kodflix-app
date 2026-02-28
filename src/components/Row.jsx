import { useState, useEffect, useRef } from 'react';
import { fetchMovies, getImageUrl } from '../services/tmdb';
import './Row.css';

const Row = ({ title, endpoint, isLargeRow = false }) => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const rowRef = useRef(null);

  useEffect(() => {
    const loadMovies = async () => {
      setIsLoading(true);
      const data = await fetchMovies(endpoint);
      setMovies(data);
      setIsLoading(false);
    };

    loadMovies();
  }, [endpoint]);

  const scroll = (direction) => {
    if (rowRef.current) {
      const { current } = rowRef;
      const scrollAmount = direction === 'left' ? -current.clientWidth * 0.75 : current.clientWidth * 0.75;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return (
      <div className="row">
        <h2 className="row__title">{title}</h2>
        <div className="row__posters row__posters--loading">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="row__poster row__poster--loading" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="row">
      <h2 className="row__title">{title}</h2>
      <div className="row__container">
        <button 
          className="row__arrow row__arrow--left" 
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        
        <div className="row__posters" ref={rowRef}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              className={`row__poster ${isLargeRow ? 'row__poster--large' : ''}`}
            >
              <img
                src={getImageUrl(
                  isLargeRow ? movie.poster_path : movie.backdrop_path,
                  isLargeRow ? 'w500' : 'w500'
                )}
                alt={movie.title || movie.name}
                loading="lazy"
              />
              <div className="row__poster-info">
                <h4>{movie.title || movie.name}</h4>
                <p>{movie.vote_average ? `${movie.vote_average.toFixed(1)} Rating` : ''}</p>
              </div>
            </div>
          ))}
        </div>

        <button 
          className="row__arrow row__arrow--right" 
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Row;
