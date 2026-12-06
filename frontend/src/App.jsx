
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

// Temporary content until you create these pages
function Enrollments() {
  return (
    <div className="dashboard-container">
      <h1>My Enrollments</h1>
      <p>View and manage your enrolled courses here.</p>
    </div>
  );
}

function Profile() {
  return (
    <div className="dashboard-container">
      <h1>My Profile</h1>
      <p>Manage your student profile here.</p>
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

            {/* All student pages share one sidebar */}
            <Route element={<StudentLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/enrollments" element={<Enrollments />} />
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
