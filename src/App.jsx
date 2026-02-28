import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Row from './components/Row';
import { endpoints } from './services/tmdb';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />
      <div className="app__rows">
        <Row 
          title="Netflix Originals" 
          endpoint={endpoints.netflixOriginals}
          isLargeRow={true}
        />
        <Row 
          title="Trending Now" 
          endpoint={endpoints.trending}
        />
        <Row 
          title="Top Rated" 
          endpoint={endpoints.topRated}
        />
        <Row 
          title="Action Movies" 
          endpoint={endpoints.actionMovies}
        />
        <Row 
          title="Comedy Movies" 
          endpoint={endpoints.comedyMovies}
        />
        <Row 
          title="Horror Movies" 
          endpoint={endpoints.horrorMovies}
        />
        <Row 
          title="Romance Movies" 
          endpoint={endpoints.romanceMovies}
        />
        <Row 
          title="Documentaries" 
          endpoint={endpoints.documentaries}
        />
      </div>
    </div>
  );
}

export default App;
