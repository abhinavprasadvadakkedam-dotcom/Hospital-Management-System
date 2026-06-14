import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import Login from "./pages/Login";


import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/" element={<Login />} />

        {/* Main Application */}
        <Route
          path="/dashboard"
          element={
            <div className="container">
              <Sidebar />
              <div className="main">
                <Header />
                <Dashboard />
              </div>
            </div>
          }
        />

        <Route
          path="/patients"
          element={
            <div className="container">
              <Sidebar />
              <div className="main">
                <Header />
                <Patients />
              </div>
            </div>
          }
        />


        <Route
          path="/doctors"
          element={
            <div className="container">
              <Sidebar />
              <div className="main">
                <Header />
                <Doctors />
              </div>
            </div>
          }
        />

        <Route
          path="/appointments"
          element={
            <div className="container">
              <Sidebar />
              <div className="main">
                <Header />
                <Appointments />
              </div>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;