// import React from 'react'
const IMG_BASE = "https://image.tmdb.org/t/p/w342";
const GENRES = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  53: "Thriller",
  10752: "War",
  37: "Western",
  10759: "Action & Adventure",
  10762: "Kids",
  10765: "Sci-Fi & Fantasy",
};
const Card = (props) => {
  const genreNames = (props.genre || [])
    .map((id) => GENRES[id])
    .filter(Boolean)
    .join(",  ");
  const posterUrl = props.cover ? `${IMG_BASE}${props.cover}` : null;
  return (
    <div className="card">
      <div className="card-img">
        {posterUrl ? (
          <img src={posterUrl} alt={props.title} loading="lazy" />
        ) : (
          <div className="no_poster">No poster</div>
        )}
      </div>
      <div className="card-info">
        <h2 className="card-title">{props.title}</h2>
        <p className="year">date released: {props.year || "none"}</p>
        <span className="mediaType">{props.mediaType}</span>
        <div className="genre_rating badges">
          <h3 className="badge">{genreNames || "N/A"}</h3>
          <h3 className="rating">⭐{props.rating || 0}</h3>
        </div>
      </div>
    </div>
  );
};

export default Card;
