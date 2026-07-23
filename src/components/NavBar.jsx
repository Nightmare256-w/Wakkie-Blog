import React from "react";
import { useLocation } from "react-router-dom";


const pageTitles = {
  "/posts": "Home",
  "/dashboard": "Dashboard",
  "/myposts": "My Posts",
};

function NavBar() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || "Wakkie";

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-title">{title}</h1>
      </div>

      
        <div className="navbar-user">
          <span className="navbar-avatar">A</span>
          <span className="navbar-username">Admin</span>
        </div>
      
    </header>
  );
}

export default NavBar;
