import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import Navbar from "../components/NavBar";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    getProductById(id).then(res => {
      setProduct(res.data);
    });
  }, [id]);

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <div className="card shadow">
          <div className="card-body">
            <div className="row">

              {/* Product Image */}
              <div className="col-md-4 text-center">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid rounded"
                    style={{ maxHeight: "400px" }}
                  />
                ) : (
                  <div className="text-muted">No image available</div>
                )}
              </div>

              {/* Product Info */}
              <div className="col-md-8">
                <h2 className="mb-3">{product.name}</h2>
                <p className="text-muted">Category: {product.category}</p>
                <p className="text-success font-weight-bold">Price: ${product.price}</p>
                <p className="text-secondary">Stock: {product.stock}</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;