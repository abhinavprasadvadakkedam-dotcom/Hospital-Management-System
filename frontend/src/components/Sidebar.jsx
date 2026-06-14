import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Later we can remove JWT token here
    localStorage.removeItem("token");

    navigate("/");
  };

  return (
    <div className="sidebar">
      <h2>🏥 HMS</h2>

      <p>Hospital Management</p>

      <ul>
        <li>
          <Link to="/dashboard" className="nav-link">
            <FaHome />
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/patients" className="nav-link">
            <FaUserInjured />
            Patients
          </Link>
        </li>

        <li>
          <Link to="/doctors" className="nav-link">
            <FaUserMd />
            Doctors
          </Link>
        </li>

        <li>
          <Link to="/appointments" className="nav-link">
            <FaCalendarCheck />
            Appointments
          </Link>
        </li>

        <li>
          <button
            className="nav-link logout-btn"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;