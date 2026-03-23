import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { searchProducts } from "../services/productService";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  
  // Lấy user từ localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    setResults([]);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.trim()) {
      try {
        const res = await searchProducts(query);
        setResults(res.data || []);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      }
    } else {
      setResults([]);
    }
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    if (location.pathname === "/search") {
      const from = location.state?.from || "/products";
      navigate(from);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand" to="/products">ProductApp</Link>

        <div className="navbar-nav d-flex align-items-center">

          {/* Search box */}
          <div className="position-relative me-3">
            <form className="d-flex" onSubmit={handleSearch}>
              <input
                className="form-control"
                type="search"
                placeholder="Search products..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (e.target.value === "") handleClear();
                }}
              />
            </form>

            {/* Search results dropdown */}
            {results.length > 0 && (
              <div className="position-absolute bg-white w-100 shadow rounded z-3">
                {results.map((product) => (
                  <div
                    key={product._id}
                    className="p-2 border-bottom"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      navigate(`/products/${product._id}`);
                      setResults([]);
                      setQuery("");
                    }}
                  >
                    {product.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User info */}
          {user && (
            <div className="navbar-text me-3" style={{ color: "#fcf6f6" }}>
              Xin chào, {user.name}
            </div>
          )}

          {/* Logout button */}
          {user && (
            <button className="btn btn-outline-light" onClick={logout}>
              Logout
            </button>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;