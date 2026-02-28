import { useState, useEffect } from 'react';
import { fetchMovies, endpoints, getImageUrl } from '../services/tmdb';
import './Banner.css';

const Banner = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchRandomMovie = async () => {
      const movies = await fetchMovies(endpoints.trending);
      if (movies.length > 0) {
        // Pick a random movie from trending
        const randomIndex = Math.floor(Math.random() * Math.min(movies.length, 10));
        setMovie(movies[randomIndex]);
      }
    };

    fetchRandomMovie();
  }, []);

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  };

  if (!movie) return null;

  return (
    <header
      className="banner"
      style={{
        backgroundImage: `url(${getImageUrl(movie?.backdrop_path, 'original')})`,
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        <div className="banner__buttons">
          <button className="banner__button banner__button--play">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Play
          </button>
          <button className="banner__button banner__button--info">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
            </svg>
            More Info
          </button>
        </div>
        <p className="banner__description">
          {truncate(movie?.overview, 150)}
        </p>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
};

export default Banner;
