import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import styles from "./Header.module.css";
import useAuth from "../../hooks/useAuth";
import { useTheme } from "../../context/ThemeContext";
import { useWishlistStore } from "../../store/wishlistStore";
import { APP_NAME } from "../../config/api";

export default function Header() {
  const { user, isAuthenticated, isStaff, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const count = useWishlistStore((s) => s.slugs.length);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className="container bar">
        <Link to="/" className="brand">{APP_NAME}</Link>
        <button className={styles.hamburger} aria-label="Toggle navigation" onClick={() => setMenuOpen(o => !o)}>
          ☰
        </button>
        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/destinations">Destinations</NavLink>
          <NavLink to="/packages">Packages</NavLink>
          <NavLink to="/group-tours">Group Tours</NavLink>


        </nav>
        <div className="row">
          <Link to="/wishlist">♥ {count}</Link>
          <button className="btn ghost sm" style={{ color: "#fff" }} onClick={toggle}>{theme === "light" ? "Dark" : "Light"}</button>
          {/* Hide login/logout on About and Packages pages */}
          {(() => {
            const hide = ["/about", "/packages", "/contact"].includes(location.pathname);
            if (hide) return null;
            return isAuthenticated ? (
              <>
                <Link to={isStaff ? "/admin" : "/portal"}>{user?.name?.split(" ")[0]}</Link>
                <button className="btn coral sm" onClick={logout}>Logout</button>
              </>
            ) : (
              <Link className="btn coral sm" to="/login">Login</Link>
            );
          })()
        </div>
      </div>
    </header>
  );
}
