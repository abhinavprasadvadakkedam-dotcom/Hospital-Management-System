import { useState, useEffect } from "react";

function Appointments() {
  const [appointments, setAppointments] = useState(() => {
    const savedAppointments = localStorage.getItem("appointments");

    return savedAppointments
      ? JSON.parse(savedAppointments)
      : [];
  });

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
  });

  useEffect(() => {
    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );
  }, [appointments]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addAppointment = () => {
    if (
      !formData.patient ||
      !formData.doctor ||
      !formData.date
    ) {
      alert("Please fill all fields");
      return;
    }

    setAppointments([
      ...appointments,
      formData,
    ]);

    setFormData({
      patient: "",
      doctor: "",
      date: "",
    });
  };

  const deleteAppointment = (indexToDelete) => {
    const updatedAppointments =
      appointments.filter(
        (_, index) => index !== indexToDelete
      );

    setAppointments(updatedAppointments);
  };

  return (
    <div className="patients-page">
      <h1>Appointments Management</h1>

      {/* Counter Card */}
      <div className="patient-stats">
        <div className="patient-count-card">
          <h3>Total Appointments</h3>
          <h1>{appointments.length}</h1>
        </div>
      </div>

      {/* Form */}
      <div className="patient-form">
        <input
          type="text"
          name="patient"
          placeholder="Patient Name"
          value={formData.patient}
          onChange={handleChange}
        />

        <input
          type="text"
          name="doctor"
          placeholder="Doctor Name"
          value={formData.doctor}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <button onClick={addAppointment}>
          Book Appointment
        </button>
      </div>

      {/* Table */}
      <div className="patient-table">
        <h2>Appointments List</h2>

        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map(
              (appointment, index) => (
                <tr key={index}>
                  <td>{appointment.patient}</td>
                  <td>{appointment.doctor}</td>
                  <td>{appointment.date}</td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteAppointment(index)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Appointments;