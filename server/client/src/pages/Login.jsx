import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevents page reload
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box shadow-lg">
        <h2 className="fw-bold mb-4 text-primary">Sandip Lab Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3 text-start">
            <label className="form-label small fw-bold">Email Address</label>
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="name@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4 text-start">
            <label className="form-label small fw-bold">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-lg w-100 mb-3"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Login"}
          </button>

          <p className="text-muted small">
            Don't have an account? <Link to="/register" className="text-decoration-none fw-bold">Register here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;