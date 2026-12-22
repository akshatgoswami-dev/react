const API_KEY = "2ac1890d5349e4889f5cbf76962c79c9";

export async function searchMovies(query) {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const url = `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(trimmed)}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("could not fetch movies");
  }

  const data = await response.json();
  console.log("data:", data);
  return data.results ?? [];
}

export default searchMovies;
