import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRight } from "../components/Icons";
import "../styles/admin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed. Please try again."
        );
      }

      navigate("/admin/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <Link to="/" className="admin-back-link">
          <ArrowRight size={15} className="admin-back-icon" />
          <span>Back to portfolio</span>
        </Link>

        <div className="admin-login-heading">
          <span className="admin-eyebrow">PRIVATE ACCESS</span>

          <h1>
            Welcome
            <br />
            <span>back.</span>
          </h1>

          <p>Sign in to manage your portfolio.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="admin-form-group">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading}>
            <span>
              {loading ? "Signing in..." : "Sign in to dashboard"}
            </span>

            {!loading && <ArrowRight size={17} />}
          </button>
        </form>

        <div className="admin-login-footer">
          <span>EMEKA EGEJURU</span>
          <span>ADMINISTRATION PORTAL</span>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;