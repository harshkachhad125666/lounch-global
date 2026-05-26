import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      toast.success("Login successful");
      navigate(location.state?.from?.pathname || "/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-soft dark:bg-slate-900 md:grid-cols-2">
        <div className="bg-gradient-to-br from-brand-600 via-cyan-500 to-sky-400 p-10 text-white">
          <p className="font-display text-3xl font-bold">RetailFlow</p>
          <h1 className="mt-10 font-display text-4xl font-bold">Smarter billing for growing retail shops.</h1>
          <p className="mt-5 text-sm text-blue-100">
            Track inventory, generate invoices, monitor low-stock products, and study revenue trends from one dashboard.
          </p>
        </div>

        <div className="p-8 sm:p-10">
          <h2 className="font-display text-3xl font-bold">Admin Login</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Sign in to manage your store operations.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              className="input"
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
            />
            <input
              className="input"
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
            <button className="btn-primary w-full" disabled={loading} type="submit">
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
            First-time setup?{" "}
            <Link className="font-semibold text-brand-600" to="/register">
              Create admin account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
