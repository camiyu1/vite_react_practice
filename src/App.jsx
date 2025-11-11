import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
} from "react-router-dom";
import { useEffect, useState } from "react";

import Dashboard from "./pages/Dashboard";
import Metrics from "./pages/Metrics";
import Alerts from "./pages/AlertsClean";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

function RequireAuth({ isAuth, children }) {
  if (!isAuth) return <Navigate to="/" replace />;
  return children;
}

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("auth");
    const u = localStorage.getItem("user");
    if (token === "true") {
      setIsAuth(true);
      setUser(u || null);
    }
  }, []);

  function login(username) {
    localStorage.setItem("auth", "true");
    localStorage.setItem("user", username);
    setIsAuth(true);
    setUser(username);
  }

  function logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem("user");
    setIsAuth(false);
    setUser(null);
  }

  return (
    <BrowserRouter>
      {isAuth && (
        <div className="top-nav">
          <div className="nav-inner">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/metrics"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Metrics
            </NavLink>
            <NavLink
              to="/alerts"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Alerts
            </NavLink>
            <NavLink
              to="/reports"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Reports
            </NavLink>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Settings
            </NavLink>

            <div className="nav-right">
              <div className="nav-user">{user}</div>
              <button className="btn" onClick={logout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="page-container">
        <Routes>
          <Route
            path="/"
            element={
              isAuth ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Login onLogin={login} />
              )
            }
          />
          <Route
            path="/dashboard"
            element={
              <RequireAuth isAuth={isAuth}>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/metrics"
            element={
              <RequireAuth isAuth={isAuth}>
                <Metrics />
              </RequireAuth>
            }
          />
          <Route
            path="/alerts"
            element={
              <RequireAuth isAuth={isAuth}>
                <Alerts />
              </RequireAuth>
            }
          />
          <Route
            path="/reports"
            element={
              <RequireAuth isAuth={isAuth}>
                <Reports />
              </RequireAuth>
            }
          />
          <Route
            path="/settings"
            element={
              <RequireAuth isAuth={isAuth}>
                <Settings />
              </RequireAuth>
            }
          />
          <Route
            path="*"
            element={<Navigate to={isAuth ? "/dashboard" : "/"} replace />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
