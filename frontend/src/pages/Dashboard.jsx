import {
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaHospital
} from "react-icons/fa";
function Dashboard() {
  return (
    <div className="dashboard">

      {/* Hero Section */}
      <div className="hero-card">

  <div className="hero-left">
    <h1>Better Care For Better Health</h1>

    <p>
      Manage patients, doctors, appointments and
      hospital activities seamlessly.
    </p>

    <button>View Reports</button>
  </div>

  <div className="hero-right">
    <img
      src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
      alt="hospital"
    />
  </div>

</div>

      {/* Statistics Cards */}
      <div className="stats">

  <div className="stat-card">
    <div className="icon-circle">
      <FaUserInjured />
    </div>

    <div>
      <h3>Total Patients</h3>
      <h1>1248</h1>
    </div>
  </div>

  <div className="stat-card">
    <div className="icon-circle">
      <FaUserMd />
    </div>

    <div>
      <h3>Total Doctors</h3>
      <h1>86</h1>
    </div>
  </div>

  <div className="stat-card">
    <div className="icon-circle">
      <FaCalendarCheck />
    </div>

    <div>
      <h3>Appointments Today</h3>
      <h1>24</h1>
    </div>
  </div>

  <div className="stat-card">
    <div className="icon-circle">
      <FaHospital />
    </div>

    <div>
      <h3>Departments</h3>
      <h1>12</h1>
    </div>
  </div>

</div>

      {/* Bottom Section */}
      <div className="bottom-section">

        {/* Recent Appointments */}
       {/* Recent Appointments */}
<div className="appointments">
  <h2>Recent Appointments</h2>

  <table>
    <thead>
      <tr>
        <th>Patient</th>
        <th>Doctor</th>
        <th>Status</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>Rahul</td>
        <td>Dr. Thomas</td>
        <td>
          <span className="confirmed">Confirmed</span>
        </td>
      </tr>

      <tr>
        <td>Anjali</td>
        <td>Dr. Joseph</td>
        <td>
          <span className="pending">Pending</span>
        </td>
      </tr>

      <tr>
        <td>Arjun</td>
        <td>Dr. Nair</td>
        <td>
          <span className="confirmed">Confirmed</span>
        </td>
      </tr>

      <tr>
        <td>Meera</td>
        <td>Dr. Varghese</td>
        <td>
          <span className="confirmed">Confirmed</span>
        </td>
      </tr>
    </tbody>
  </table>
</div>

        {/* Quick Actions */}
        <div className="quick-actions">

          <h2>Quick Actions</h2>

          <div className="action-card">
            ➕ Add Patient
          </div>

          <div className="action-card">
            🩺 Add Doctor
          </div>

          <div className="action-card">
            📅 New Appointment
          </div>

          <div className="action-card">
            📊 Generate Report
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;