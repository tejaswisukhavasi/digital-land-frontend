import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import LandDetails from "./pages/LandDetails";
import RentDetails from "./pages/RentDetails"; // ✅ Added this
import SellerForm from "./pages/SellerForm";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import RentForm from "./pages/RentForm";
import { isLoggedIn, logout } from "./utils/auth";
import "./App.css";

// ✅ Navbar Component
function Navbar() {
  const loggedIn = isLoggedIn();

  return (
    <nav className="navbar">
      <div className="logo">Digital Land Exchange</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/seller-form">Sell Land</Link>
        <Link to="/rent-form">Rent</Link>

        {!loggedIn ? (
          <>
            <Link to="/signup">Signup</Link>
            <Link to="/login">Login</Link>
          </>
        ) : (
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

// ✅ Private route (protects pages)
function PrivateRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/login" />;
}

// ✅ Public route (redirects logged-in users)
function PublicRoute({ children }) {
  return isLoggedIn() ? <Navigate to="/" /> : children;
}

// ✅ Layout wrapper (hides navbar on login/signup)
function Layout({ children }) {
  const location = useLocation();
  const hideNavbar = ["/login", "/signup"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
    </>
  );
}

// ✅ Main App Component
export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Home */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />

          {/* Sell Form */}
          <Route
            path="/seller-form"
            element={
              <PrivateRoute>
                <SellerForm />
              </PrivateRoute>
            }
          />

          {/* Rent Form */}
          <Route
            path="/rent-form"
            element={
              <PrivateRoute>
                <RentForm />
              </PrivateRoute>
            }
          />

          {/* Land Details */}
          <Route
            path="/land/:id"
            element={
              <PrivateRoute>
                <LandDetails />
              </PrivateRoute>
            }
          />

          {/* ✅ Rent Details */}
          <Route
            path="/rent/:id"
            element={
              <PrivateRoute>
                <RentDetails />
              </PrivateRoute>
            }
          />

          {/* Auth Pages */}
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            }
          />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
        </Routes>
      </Layout>
    </Router>
  );
}
