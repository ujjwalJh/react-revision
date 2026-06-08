import "../css/Favorites.css";
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";

function Favrouites() {
  const { favorites } = useMovieContext();

  if (favorites.length > 0) {
    return (
      <div className="Favrouites">
        <h2>Your Favrouites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="Favrouites-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Start adding movies to your Favrouites and they will appear here!</p>
    </div>
  );
}

export default Favrouites;