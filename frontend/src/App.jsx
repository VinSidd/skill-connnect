import './App.css';

import {
  BrowserRouter,
  Routes,
  Route,
  Outlet
} from 'react-router-dom';

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import { getStoredUser } from "./services/authService";

import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';

// Shared student portal layout
function StudentLayout() {
  return (
    <div className="dashboard-page">
      <Sidebar />
      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  );
}

function Profile() {
  const user = getStoredUser();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-label">ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Your SkillConnect student account details.</p>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div>
            <p>Full Name</p>
            <h3>{user?.fullName || user?.name || "Student"}</h3>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div>
            <p>Email Address</p>
            <h3>{user?.email || "Not available"}</h3>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div>
            <p>Role</p>
            <h3>{user?.role || "STUDENT"}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">

        <Navbar />

        <main className="main-content">
          <Routes>

            {/* Public pages */}
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected student portal routes */}
            <Route
              element={
                <ProtectedRoute>
                  <StudentLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/enrollments" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/student/categories" element={<Courses />} />
            </Route>

          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;