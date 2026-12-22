import "./App.css";
import { useState } from "react";
import Filter from "./components/filter/Filter";
import Header from "./components/header/Header";
import { searchMovies } from "./api/movies";
import Card from "./components/Card";
function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  async function handleSearch() {
    const results = await searchMovies(query);
    setMovies(results);
  }

  let content;
  if(movies.length>0){
    content = (
      
    )
  }
  return (
    <div className="App">
      <Header />

      <Filter query={query} setQuery={setQuery} onSearch={handleSearch} />

      <div className="card_container">
        <div className="block">
          <p>Movies found: {movies.length}</p>
        </div>
        {movies.map((movie) => {
          return (
            <Card
              key={movie.id}
              cover={movie.poster_path}
              title={movie.title || movie.name}
              year={movie.release_date || movie.first_air_date}
              genre={movie.genre_ids}
              rating={movie.vote_average}
              mediaType={movie.media_type}
            />
          );
        })}
        <div></div>
      </div>
    </div>
  );
}

export default App;
