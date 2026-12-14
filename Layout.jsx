import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { BookOpen, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui";
import ConfigNotice from "./ConfigNotice";

export default function Layout() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  async function handleSignOut() {
    if (auth) await signOut(auth);
    navigate("/", { replace: true });
    setMenuOpen(false);
  }

  const links = user
    ? [
        { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/notes", label: "My Notes", icon: BookOpen },
      ]
    : [];

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><BookOpen size={19} /></span>
          <span>Campus<span className="brand-light">Workspace</span></span>
        </Link>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {user ? links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <Icon size={17} /> {label}
            </NavLink>
          )) : (
            <>
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Home</NavLink>
              <NavLink to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>Sign in</NavLink>
              <Link to="/register" className="btn btn-primary nav-cta" onClick={() => setMenuOpen(false)}>Create account</Link>
            </>
          )}
          {user && (
            <div className="user-menu">
              <span className="user-email" title={user.email}>{user.email}</span>
              <Button variant="ghost" onClick={handleSignOut}><LogOut size={16} /> Sign out</Button>
            </div>
          )}
        </nav>
      </header>
      <ConfigNotice />
      <main className="main-content"><Outlet /></main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Campus Workspace</span>
        <span>Private notes. Clear mind. Better learning.</span>
      </footer>
    </div>
  );
}
