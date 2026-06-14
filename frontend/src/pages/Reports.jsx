function Reports() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>📊 Hospital Reports</h1>

      <div
        style={{
          marginTop: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        <div className="report-card">
          <h3>Total Patients</h3>
          <p>1248</p>
        </div>

        <div className="report-card">
          <h3>Total Doctors</h3>
          <p>86</p>
        </div>

        <div className="report-card">
          <h3>Appointments Today</h3>
          <p>24</p>
        </div>

        <div className="report-card">
          <h3>Departments</h3>
          <p>12</p>
        </div>
      </div>
    </div>
  );
}

export default Reports;