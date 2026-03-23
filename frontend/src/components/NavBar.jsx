// Navbar.jsx
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { searchProducts } from "../services/productService";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Lấy user từ token/localStorage
  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(atob(token.split(".")[1])) : null;

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/products"); // quay về trang product list
  };

  // --- Debounce search + dropdown preview ---
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const delay = setTimeout(async () => {
      try {
        const { data } = await searchProducts(query);
        setResults(data.slice(0, 5)); // show top 5
      } catch (err) {
        console.error(err);
        setResults([]);
      }
    }, 300); // debounce 300ms

    return () => clearTimeout(delay);
  }, [query]);

  // --- Auto navigate sang SearchPage khi gõ ---
  useEffect(() => {
    if (!query.trim()) return;

    const delay = setTimeout(() => {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`, {
        state: { from: location.pathname },
      });
    }, 600); // delay 600ms để tránh navigate quá nhanh

    return () => clearTimeout(delay);
  }, [query, navigate, location.pathname]);

  // --- Submit search bằng Enter / nút Search ---
  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`, {
      state: { from: location.pathname },
    });
    setResults([]);
  };

  // --- Clear search ---
  const handleClear = () => {
    setQuery("");
    setResults([]);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/products">
          ProductApp
        </Link>

        <div className="navbar-nav me-auto">
          <Link className="nav-link" to="/products">
            All Products
          </Link>
        </div>

        {/* SEARCH BOX */}
        <div className="position-relative me-3">
          <form className="d-flex" onSubmit={handleSearch}>
            <input
              type="search"
              className="form-control"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-outline-light ms-2">
              Search
            </button>
          </form>

          {/* DROPDOWN PREVIEW */}
          {results.length > 0 && (
            <div className="position-absolute bg-white w-100 shadow rounded z-3">
              {results.map((product) => (
                <div
                  key={product._id}
                  className="p-2 border-bottom"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate(`/products/${product._id}`);
                    handleClear();
                  }}
                >
                  {product.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* USER INFO */}
        {user && (
          <div className="navbar-text me-3 text-light">
            Xin chào, {user.username || "User"}
          </div>
        )}

        {/* LOGOUT */}
        <button className="btn btn-outline-light" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;