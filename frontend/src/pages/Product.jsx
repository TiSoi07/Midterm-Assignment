import { useEffect, useState, useCallback } from "react";
import { getProducts, deleteProduct } from "../services/productService";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { getUserRole } from "../services/authService";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 8;
  const navigate = useNavigate();

  // Lấy role của user hiện tại
  const userRole = getUserRole(); // 'admin' hoặc 'user'

  const fetchProducts = useCallback(async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      try {
        await deleteProduct(id);
        fetchProducts();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleClick = (id) => {
    navigate(`/products/${id}`);
  };

  // Pagination logic
  const totalPages = Math.ceil(products.length / limit);
  const start = (page - 1) * limit;
  const paginatedProducts = products.slice(start, start + limit);

  return (
    <div className="container mt-4">
      <Navbar />

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary">🛒 Products</h2>

        {/* Chỉ admin mới thấy nút Add */}
        {userRole === "admin" && (
          <Link to="/add" className="btn btn-primary">+ Add Product</Link>
        )}
      </div>

      {/* Product Grid */}
      <div className="row">
        {paginatedProducts.map((product) => (
          <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product._id}>
            <div className="card h-100">

              <img
                src={product.image || "https://via.placeholder.com/300x300"}
                onClick={() => handleClick(product._id)}
                className="card-img-top"
                style={{ height: "300px", objectFit: "cover", cursor: "pointer" }}
                alt={product.name}
              />

              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="text-muted">Category: {product.category}</p>
                <p className="text-success font-weight-bold">${product.price}</p>
                <p className="text-secondary">Stock: {product.stock}</p>

                {/* Chỉ admin mới thấy Edit/Delete */}
                {userRole === "admin" && (
                  <div className="d-flex justify-content-between mt-2">
                    <Link
                      to={`/edit/${product._id}`}
                      className="btn btn-warning btn-sm"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <nav className="mt-4">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setPage(page - 1)}>Previous</button>
          </li>

          {[...Array(totalPages)].map((_, index) => (
            <li key={index} className={`page-item ${page === index + 1 ? "active" : ""}`}>
              <button className="page-link" onClick={() => setPage(index + 1)}>{index + 1}</button>
            </li>
          ))}

          <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default ProductList;