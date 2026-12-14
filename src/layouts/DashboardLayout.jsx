
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import {
  Search,
  Bell,
  Menu,
  X
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import { getCurrentUser } from "../lib/currentUser";

function DashboardLayout({ children }) {
  const user = getCurrentUser();
  const initials = user?.fullName
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  const openNotifications = () => {
    navigate("/notifications");
  };

  return (
    <div className="dashboard-layout">

      {/* MOBILE MENU OVERLAY */}
      {mobileMenu && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={
          mobileMenu
            ? "mobile-sidebar open"
            : "mobile-sidebar"
        }
      >
        <Sidebar />
      </div>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* TOP NAVBAR */}
        <header className="dashboard-topbar">

          <div className="topbar-left">

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
            >
              {mobileMenu ? (
                <X size={21} />
              ) : (
                <Menu size={21} />
              )}
            </button>

            <div>
              <h3>Dashboard</h3>
              <p>Welcome back to PrepAI</p>
            </div>

          </div>

          <div className="topbar-right">

            {/* SEARCH */}
            <div className="dashboard-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search anything..."
              />
            </div>

            {/* NOTIFICATION BUTTON */}
            <button
              className="notification-btn"
              onClick={openNotifications}
              aria-label="Open notifications"
              title="Notifications"
              type="button"
            >
              <Bell size={19} />
              <span className="notification-dot"></span>
            </button>

            {/* PROFILE */}
            <div className="topbar-profile">
              <div
                className="profile-avatar"
                aria-label={`${user?.fullName || "User"} profile`}
                title={user?.fullName || "User profile"}
              >
                <span>{initials}</span>
              </div>

              <div className="profile-details">
                <h4>{user?.fullName || "Your account"}</h4>
                <p>{user?.email || "PrepAI account"}</p>
              </div>
            </div>

          </div>

        </header>

        {/* PAGE CONTENT */}
        <section className="dashboard-content">
          {children || <Outlet />}
        </section>

      </main>

    </div>
  );
}

export default DashboardLayout;
