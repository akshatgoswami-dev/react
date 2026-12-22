import "./App.css";
import { useState } from "react";
import Filter from "./components/filter/Filter";
import Header from "./components/header/Header";
import { searchMovies } from "./api/movies";
import Card from "./components/Card";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearch() {
    setHasSearched(true);
    const results = await searchMovies(query);
    setMovies(results);
  }

  let content;
  if (movies.length > 0) {
    content = (
      <div className="card_container">
        {movies.map((movie) => (
          <Card
            key={movie.id}
            cover={movie.poster_path}
            title={movie.title || movie.name}
            year={movie.release_date || movie.first_air_date}
            genre={movie.genre_ids}
            rating={movie.vote_average}
            mediaType={movie.media_type}
          />
        ))}
      </div>
    );
  } else if (hasSearched) {
    content = (
      <div className="empty-state">
        <p>🚧No movies found for "{query}". Try another title.</p>
      </div>
    );
  } else {
    content = (
      <div className="empty-state">
        <p>Search a movie above to get started 🔍.</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Header />

      <Filter query={query} setQuery={setQuery} movieSearch={handleSearch} />

      {movies.length > 0 && (
        <div className="block">
          <p>Movies found: {movies.length}</p>
        </div>
      )}

      {content}
    </div>
  );
}

export default App;

