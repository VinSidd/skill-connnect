import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  getStoredUser,
  isAuthenticated,
  logout,
} from "../services/authService";

function Navbar() {
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = isAuthenticated();
  const user = getStoredUser() || {};

  const handleLogout = () => {
    logout();
    setShowProfile(false);
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">S</span>
          <span>SkillConnect</span>
        </Link>

        {/* Navigation Links */}
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        {/* Right Side */}
        {isLoggedIn ? (
          <div className="nav-auth profile-container">

            <button
              className="profile-button"
              onClick={() => setShowProfile(!showProfile)}
            >
              <img
                src={
                  user.profileImage ||
                  "https://i.pravatar.cc/100?img=47"
                }
                alt="Profile"
                className="profile-image"
              />

              <span>{user.fullName || user.name || "Student"}</span>
              <span>▾</span>
            </button>

            {showProfile && (
              <div className="profile-dropdown">
                <Link
                  to="/dashboard"
                  onClick={() => setShowProfile(false)}
                >
                  Dashboard
                </Link>

                <Link
                  to="/enrollments"
                  onClick={() => setShowProfile(false)}
                >
                  My Enrollments
                </Link>

                <Link
                  to="/profile"
                  onClick={() => setShowProfile(false)}
                >
                  My Profile
                </Link>

                <button onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}

          </div>
        ) : (
          <div className="nav-auth">
            <Link to="/login" className="nav-login">
              Login
            </Link>

            <Link to="/signup" className="nav-register">
              Sign Up
            </Link>
          </div>
        )}

      </div>
    </header>
  );
}

export default Navbar;