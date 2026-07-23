import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiHome, FiFileText, FiLogOut } from "react-icons/fi";

const navItems = [
  { to: "/posts", label: "Home", icon: FiHome },
  { to: "/myposts", label: "My Posts", icon: FiFileText },
];

function SideBar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo">W</span>
        <span className="sidebar-title">Wakkie Blog</span>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {navItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `sidebar-link${isActive ? " active" : ""}`
                }
              >
                <Icon className="sidebar-icon" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button
          type="button"
          onClick={handleLogout}
          className="sidebar-link sidebar-logout"
        >
          <FiLogOut className="sidebar-icon" />
          <span>Logout</span>
        </button>
      </div>


    </aside>
  );
}

export default SideBar;
