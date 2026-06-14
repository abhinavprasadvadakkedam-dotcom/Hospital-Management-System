import { useState, useEffect } from "react";

function Doctors() {
  const [doctors, setDoctors] = useState(() => {
    const savedDoctors = localStorage.getItem("doctors");

    return savedDoctors
      ? JSON.parse(savedDoctors)
      : [
          {
            name: "Dr. Thomas",
            specialization: "Cardiology",
            experience: 10,
          },
          {
            name: "Dr. Joseph",
            specialization: "Neurology",
            experience: 8,
          },
        ];
  });

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
  });

  useEffect(() => {
    localStorage.setItem(
      "doctors",
      JSON.stringify(doctors)
    );
  }, [doctors]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addDoctor = () => {
    if (
      !formData.name ||
      !formData.specialization ||
      !formData.experience
    ) {
      alert("Please fill all fields");
      return;
    }

    setDoctors([...doctors, formData]);

    setFormData({
      name: "",
      specialization: "",
      experience: "",
    });
  };

  const deleteDoctor = (indexToDelete) => {
    const updatedDoctors = doctors.filter(
      (_, index) => index !== indexToDelete
    );

    setDoctors(updatedDoctors);
  };

  return (
    <div className="patients-page">
      <h1>Doctors Management</h1>

      <div className="patient-stats">
        <div className="patient-count-card">
          <h3>Total Doctors</h3>
          <h1>{doctors.length}</h1>
        </div>
      </div>

      <div className="patient-form">
        <input
          type="text"
          name="name"
          placeholder="Doctor Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          value={formData.specialization}
          onChange={handleChange}
        />

        <input
          type="number"
          name="experience"
          placeholder="Experience (Years)"
          value={formData.experience}
          onChange={handleChange}
        />

        <button onClick={addDoctor}>
          Add Doctor
        </button>
      </div>

      <div className="patient-table">
        <h2>Doctors List</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor, index) => (
              <tr key={index}>
                <td>{doctor.name}</td>
                <td>{doctor.specialization}</td>
                <td>{doctor.experience} Years</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteDoctor(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Doctors;