const API_KEY = '148296eaa92d756f458c42bd9e62a769';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Sample movie data for demo purposes (when API key is invalid)
const sampleMovies = [
  { id: 1, title: "Inception", backdrop_path: "/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg", poster_path: "/9gk7admal4BN054rWdD6zDS1Jhb.jpg", vote_average: 8.4, overview: "A thief who steals corporate secrets through the use of dream-sharing technology." },
  { id: 2, title: "The Dark Knight", backdrop_path: "/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg", poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg", vote_average: 9.0, overview: "Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into anarchy." },
  { id: 3, title: "Interstellar", backdrop_path: "/xJHokMbljvjADYdit5fK5VQsXEG.jpg", poster_path: "/gEU2QniL6C8z19uVOtYnZ5UYj52.jpg", vote_average: 8.6, overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival." },
  { id: 4, title: "The Matrix", backdrop_path: "/fNG7i7RqMErkyqhGHQjOiqITWA3.jpg", poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", vote_average: 8.2, overview: "A computer hacker learns about the true nature of his reality and his role in the war against its controllers." },
  { id: 5, title: "Avengers: Endgame", backdrop_path: "/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg", poster_path: "/or06FN3Dka5tukK1e9sl16pB3iy.jpg", vote_average: 8.3, overview: "The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe." },
  { id: 6, title: "Parasite", backdrop_path: "/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg", poster_path: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", vote_average: 8.5, overview: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan." },
  { id: 7, title: "Spider-Man: No Way Home", backdrop_path: "/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg", poster_path: "/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg", vote_average: 8.0, overview: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help." },
  { id: 8, title: "Dune", backdrop_path: "/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg", poster_path: "/d5NXSklXo0qyIYkgV94XAgMIckC.jpg", vote_average: 7.9, overview: "Paul Atreides must travel to the most dangerous planet in the universe to ensure the future of his family and his people." },
  { id: 9, title: "The Batman", backdrop_path: "/5P8SmMzSNYikXpxil6BYzJ16611.jpg", poster_path: "/74xTEgt7R36FpoooUZ64bFG8 tay.jpg", vote_average: 7.8, overview: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate." },
  { id: 10, title: "Top Gun: Maverick", backdrop_path: "/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg", poster_path: "/62HCnUTziyWcpDaBO2i1DX17ljH.jpg", vote_average: 8.3, overview: "After more than thirty years of service as one of the Navy's top aviators, Pete Mitchell is where he belongs." },
];

// TMDB API endpoints
export const endpoints = {
  trending: `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
  netflixOriginals: `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_networks=213`,
  topRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`,
  actionMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
  comedyMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
  horrorMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27`,
  romanceMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  documentaries: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99`,
};

// Fetch movies from a given endpoint
export const fetchMovies = async (endpoint) => {
  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      // If API fails, return sample data for demo
      console.warn('TMDB API returned error, using sample data. Please get a valid API key from https://www.themoviedb.org/settings/api');
      return sampleMovies.map(m => ({...m, id: m.id + Math.random()}));
    }
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching movies:', error);
    // Return sample data on error
    return sampleMovies.map(m => ({...m, id: m.id + Math.random()}));
  }
};

// Get image URL with size
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Fetch movie details
export const fetchMovieDetails = async (movieId, type = 'movie') => {
  try {
    const response = await fetch(`${BASE_URL}/${type}/${movieId}?api_key=${API_KEY}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Search movies
export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};
