import { useState, useEffect } from "react";

function Patients() {
  const [patients, setPatients] = useState(() => {
    const savedPatients = localStorage.getItem("patients");

    return savedPatients
      ? JSON.parse(savedPatients)
      : [
          {
            name: "Rahul",
            age: 25,
            disease: "Fever",
            phone: "9876543210",
          },
          {
            name: "Anjali",
            age: 30,
            disease: "Diabetes",
            phone: "9876541230",
          },
        ];
  });

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    disease: "",
    phone: "",
  });

  useEffect(() => {
    localStorage.setItem(
      "patients",
      JSON.stringify(patients)
    );
  }, [patients]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addPatient = () => {
    if (
      !formData.name ||
      !formData.age ||
      !formData.disease ||
      !formData.phone
    ) {
      alert("Please fill all fields");
      return;
    }

    setPatients([...patients, formData]);

    setFormData({
      name: "",
      age: "",
      disease: "",
      phone: "",
    });
  };

  const deletePatient = (indexToDelete) => {
    const updatedPatients = patients.filter(
      (_, index) => index !== indexToDelete
    );

    setPatients(updatedPatients);
  };

  return (
    <div className="patients-page">
      <h1>Patients Management</h1>

      {/* Total Patients Card */}
      <div className="patient-stats">
        <div className="patient-count-card">
          <h3>Total Patients</h3>
          <h1>{patients.length}</h1>
        </div>
      </div>

      {/* Patient Form */}
      <div className="patient-form">
        <input
          type="text"
          name="name"
          placeholder="Patient Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />

        <input
          type="text"
          name="disease"
          placeholder="Disease"
          value={formData.disease}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <button onClick={addPatient}>
          Add Patient
        </button>
      </div>

      {/* Patient Table */}
      <div className="patient-table">
        <h2>Patients List</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Disease</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((patient, index) => (
              <tr key={index}>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.disease}</td>
                <td>{patient.phone}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deletePatient(index)}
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

export default Patients;