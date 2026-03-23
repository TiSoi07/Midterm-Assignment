import { useState } from "react";
import { login } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEnvelope, FaLock } from "react-icons/fa";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login({ email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/products");
    } catch {
      alert("Login failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, #f8f9fa, #e9ecef)" }}
    >
      <div className="card shadow-lg rounded-4 p-5" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="text-center text-danger mb-4 fw-bold">🎬 MovieApp</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3 position-relative">
            <FaEnvelope
              style={{ position: "absolute", top: "12px", left: "10px", color: "#adb5bd" }}
            />
            <input
              type="email"
              className="form-control form-control-lg ps-5 rounded-pill"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 position-relative">
            <FaLock
              style={{ position: "absolute", top: "12px", left: "10px", color: "#adb5bd" }}
            />
            <input
              type="password"
              className="form-control form-control-lg ps-5 rounded-pill"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-danger w-100 btn-lg rounded-pill mb-3"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <Link
            to="/register"
            className="btn btn-outline-secondary w-100 btn-lg rounded-pill"
          >
            Create Account
          </Link>
        </form>

        <p className="text-center mt-3 text-muted">
          &copy; {new Date().getFullYear()} MovieApp
        </p>
      </div>
    </div>
  );
}

export default Login;