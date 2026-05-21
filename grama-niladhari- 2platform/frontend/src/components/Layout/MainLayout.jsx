import React from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../security/AuthContext.jsx";
import AdminDailyNotesNav from "./AdminDailyNotesNav.jsx";
import AdminLandsNav from "./AdminLandsNav.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

function MainLayout() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="navbar bg-gradient-to-r from-primary/10 to-secondary/10 shadow-lg">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost normal-case text-xl gap-2">
            <span className="text-2xl">🏛️</span>
            <span className="font-bold">Nearest Officer</span>
          </Link>
        </div>
        <div className="flex-none gap-2">
          {user && (
            <span className="mr-2 text-sm">
              {user.email} ({user.role})
            </span>
          )}
          <LanguageSwitcher />
          <ThemeToggle />
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar placeholder">
              <div className="bg-neutral-focus text-neutral-content rounded-full w-10">
                <span>{user ? user.email.charAt(0).toUpperCase() : "?"}</span>
              </div>
            </label>
            <ul
              tabIndex={0}
              className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
            >
              {!user && (
                <>
                  <li>
                    <Link to="/login">{t("login")}</Link>
                  </li>
                  <li>
                    <Link to="/register">{t("citizenRegister")}</Link>
                  </li>
                </>
              )}
              {user && (
                <>
                  <li>
                    <button onClick={handleLogout}>{t("logout")}</button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>

      {user && (
        <div className="bg-base-200 border-b border-base-300">
          <div className="max-w-6xl mx-auto px-4 py-2 flex gap-4 flex-wrap">
            {user.role === "CITIZEN" && (
              <>
                <NavLink to="/citizen/requests" className="btn btn-sm btn-ghost gap-1">
                  <span>📋</span> Requests
                </NavLink>
                <NavLink to="/citizen/appointments" className="btn btn-sm btn-ghost gap-1">
                  <span>📅</span> Appointments
                </NavLink>
                <NavLink to="/citizen/messages" className="btn btn-sm btn-ghost gap-1">
                  <span>💬</span> Messages
                </NavLink>
                <NavLink to="/citizen/payments" className="btn btn-sm btn-ghost gap-1">
                  <span>💳</span> Payments
                </NavLink>
                <NavLink to="/notices" className="btn btn-sm btn-ghost gap-1">
                  <span>📢</span> Notices
                </NavLink>
              </>
            )}
            {user.role === "ADMIN" && (
              <>
                <NavLink to="/admin/dashboard" className="btn btn-sm btn-ghost gap-1">
                  <span>📊</span> Dashboard
                </NavLink>
                <NavLink to="/admin/requests" className="btn btn-sm btn-ghost gap-1">
                  <span>📋</span> Requests
                </NavLink>
                <NavLink to="/admin/appointments" className="btn btn-sm btn-ghost gap-1">
                  <span>📅</span> Appointments
                </NavLink>
                <NavLink to="/admin/messages" className="btn btn-sm btn-ghost gap-1">
                  <span>💬</span> Messages
                </NavLink>
                <NavLink to="/admin/notices" className="btn btn-sm btn-ghost gap-1">
                  <span>📢</span> Notices
                </NavLink>
                <NavLink to="/admin/payments" className="btn btn-sm btn-ghost gap-1">
                  <span>💳</span> Payments
                </NavLink>
                <NavLink to="/admin/households" className="btn btn-sm btn-ghost gap-1">
                  <span>🏠</span> Households
                </NavLink>
                <AdminDailyNotesNav />
                <AdminLandsNav />
              </>
            )}
          </div>
        </div>
      )}

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
