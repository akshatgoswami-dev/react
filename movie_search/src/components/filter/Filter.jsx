// import React from "react";

 

const Filter = ({ query, setQuery, movieSearch }) => {
  function handleSubmit(e) {
    e.preventDefault();
    movieSearch();
  }
  return (
    <div className="filterBar">
      <form onSubmit={handleSubmit} className="searchBar">
        <div className="search-input-wrap">
          <span className="search-icon" aria-hidden="true">
            <i className="ri-search-eye-line"></i>
          </span>

          <input
            className="search_input"
            type="text"
            placeholder="Search for a movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="search_Btn buttons">
            Search
          </button>
        </div>
      </form>

      <div className="categories">
        <button className="buttons" defaultChecked="true">
          all
        </button>
        <button className="buttons"> Movies</button>
        <button className="buttons">TV Series</button>
        <button className="buttons">Release year</button>
        <button className="buttons">Rating 7.0+</button>
        <select id="dropdown" className="buttons" defaultValue="">
          <option value="" disabled>
            genre
          </option>
          <option value="action">Action</option>
          <option value="sci-fi">Sci-Fi</option>
          <option value="mystery">Mystery</option>
        </select>
      </div>
    </div>
  );
};

export default Filter;
