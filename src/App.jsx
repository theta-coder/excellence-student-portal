import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import FeeDetails from './pages/FeeDetails';
import Attendance from './pages/Attendance';
import Timetable from './pages/Timetable';
import Assignments from './pages/Assignments';
import Library from './pages/Library';
import Layout from './components/Layout';

// LOGIN TEMPORARILY DISABLED — bypass kiya gaya hai
const DEMO_STUDENT = { id: 1, student_name: 'Demo Student', roll_no: 'DEMO-001', admission_no: 'ADM001' };

function App() {
  const [currentStudent] = useState(DEMO_STUDENT);

  const handleLogout = () => {};

  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/dashboard" />} />

      <Route path="/" element={<Layout student={currentStudent} onLogout={handleLogout} />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="fees" element={<FeeDetails />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="timetable" element={<Timetable />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="library" element={<Library />} />
      </Route>
    </Routes>
  );
}

export default App;
