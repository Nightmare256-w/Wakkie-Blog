import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import SideBar from "./SideBar";

function Layout() {
  return (
    <div className="app-layout">
      <SideBar />
      <div className="app-main">
        <NavBar />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
