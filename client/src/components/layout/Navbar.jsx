import { LogOut, Moon, Search, Sun } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Welcome back, {user?.name}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Manage stock, billing, and analytics from one panel.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative">
          <Search className="absolute left-3 top-3.5 text-slate-400" size={16} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Quick search"
            className="input pl-9"
          />
        </div>

        <button type="button" onClick={toggleTheme} className="btn-secondary flex items-center gap-2">
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          {theme === "dark" ? "Light" : "Dark"}
        </button>

        <button type="button" onClick={handleLogout} className="btn-secondary flex items-center gap-2">
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
