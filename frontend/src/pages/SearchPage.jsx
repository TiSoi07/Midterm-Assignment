import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { searchProducts } from "../services/productService";
import Navbar from "../components/NavBar";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function SearchPage() {
  const query = useQuery().get("q");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) return;
      try {
        const res = await searchProducts(query);
        setResults(res.data || []);
      } catch (err) {
        console.error(err);
        setResults([]);
      }
    };
    fetchResults();
  }, [query]);

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h3>Search results for "{query}"</h3>
        <div className="row mt-3">
          {results.length > 0 ? (
            results.map((product) => (
              <div className="col-md-3 mb-4" key={product._id}>
                <div
                  className="card h-100"
                  onClick={() => navigate(`/products/${product._id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={product.image || "https://via.placeholder.com/300x300"}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                    alt={product.name}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="text-success">${product.price}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted">No products found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchPage;