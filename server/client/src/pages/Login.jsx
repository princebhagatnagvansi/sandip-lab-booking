import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 1. Send Login Request
      const res = await API.post("/auth/login", { email, password });
      
      // 2. Store Token (Essential for PrivateRoutes)
      localStorage.setItem("token", res.data.token);
      
      // 3. Store Role (Safe check to prevent crashes if user object is missing)
      const userRole = res.data.user?.role || "student";
      localStorage.setItem("role", userRole);
      
      // 4. Redirect to Dashboard
      navigate("/dashboard");

    } catch (error) {
      console.error("Login Error:", error);
      // Show the actual error from the backend if it exists
      const errorMessage = error.response?.data?.message || "Login Failed. Please check your connection.";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box shadow-lg">
        <h2 className="fw-bold mb-2 text-primary">Sandip Lab Login</h2>
        <p className="text-muted mb-4 small">Enter your credentials to access the lab portal</p>
        
        <form onSubmit={handleLogin}>
          {/* Email Input */}
          <div className="mb-3 text-start">
            <label className="form-label small fw-bold text-secondary">Email Address</label>
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="example@sandipuniversity.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="mb-4 text-start">
            <label className="form-label small fw-bold text-secondary">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Login Button */}
          <button 
            type="submit" 
            className="btn btn-primary btn-lg w-100 mb-3 shadow-sm"
            disabled={loading}
          >
            {loading ? (
              <span>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Verifying...
              </span>
            ) : (
              "Login"
            )}
          </button>

          {/* Registration Link */}
          <p className="text-muted small mt-2">
            Don't have an account?{" "}
            <Link to="/register" className="text-decoration-none fw-bold text-primary">
              Register here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;