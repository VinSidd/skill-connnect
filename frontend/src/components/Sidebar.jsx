
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="learning-sidebar">

      <div className="sidebar-title">
        <span className="sidebar-title-icon">S</span>
        <div>
          <h3>Learning Space</h3>
          <p>Your learning journey</p>
        </div>
      </div>

      <div className="sidebar-section-label">
        MAIN MENU
      </div>

      <nav className="sidebar-navigation">

        <NavLink to="/dashboard" className="sidebar-item">
          <span className="sidebar-icon">▦</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/student/categories" className="sidebar-item">
          <span className="sidebar-icon">▤</span>
          <span>Categories</span>
        </NavLink>

        <NavLink to="/enrollments" className="sidebar-item">
          <span className="sidebar-icon">▣</span>
          <span>My Enrollments</span>
        </NavLink>

      </nav>

      <div className="sidebar-section-label account-label">
        ACCOUNT
      </div>

      <nav className="sidebar-navigation">

        <NavLink to="/profile" className="sidebar-item">
          <span className="sidebar-icon">♙</span>
          <span>My Profile</span>
        </NavLink>

        <button
          type="button"
          className="sidebar-item sidebar-logout"
          onClick={handleLogout}
        >
          <span className="sidebar-icon">↪</span>
          <span>Logout</span>
        </button>

      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help-icon">?</div>
        <div>
          <h4>Keep Learning!</h4>
          <p>Small steps lead to big achievements.</p>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
