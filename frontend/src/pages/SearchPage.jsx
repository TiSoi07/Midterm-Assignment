import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchMovies, deleteMovie } from "../services/movieService";  // Added deleteMovie import
import { Link } from "react-router-dom";

function SearchPage() {
  const { search } = useLocation();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const query = new URLSearchParams(search).get("q");

  useEffect(() => {
    if (!query) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data } = await searchMovies(query);
        setMovies(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchData();
  }, [query]);

  // Added handleDelete function
  const handleDelete = async (id) => {
    try {
      await deleteMovie(id);
      setMovies(movies.filter((movie) => movie._id !== id));  // Remove from state
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="container">
      <h3 className="mb-4">Search results for: "{query}"</h3>
      {loading && <p>Loading...</p>}
      {!loading && movies.length === 0 && <p>No results found.</p>}

      <div className="row">
        {movies.map((movie) => (
          <div key={movie._id} className="col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="card h-100 shadow-sm">
              <Link to={`/movies/${movie._id}`}>
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="card-img-top"
                  style={{
                    height: "350px",
                    objectFit: "cover",
                    cursor: "pointer",
                  }}
                />
              </Link>

              {/* Movie Info */}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{movie.title}</h5>
                <p
                  className="card-text text-muted"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {movie.description}
                </p>

                {/* Buttons */}
                <div className="mt-auto">
                  <Link to={`/edit/${movie._id}`} className="btn btn-warning btn-sm me-2">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(movie._id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchPage;