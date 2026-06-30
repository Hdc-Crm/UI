/** @format */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
<<<<<<< HEAD
import Leads from "./pages/Leads";
import NewLead from "./pages/NewLead";
import Deals from "./pages/Deals";
import Tasks from "./pages/Tasks";
import Activity from "./pages/Activity";
=======
import ProtectedRoute from "./components/ProtectedRoute";
>>>>>>> 3bbe0e069bc4c24ec5aa164fc094083c31c3ca1c

function App() {
  return (
    <BrowserRouter>
<<<<<<< HEAD
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/leads/new" element={<NewLead />} />
        <Route path="/leads/edit/:id" element={<NewLead />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/deals/new" element={<Deals />} />
        <Route path = "/tasks" element={<Tasks />} />
        <Route path = "/activities" element={<Activity />} />
      
      </Routes>
=======
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
>>>>>>> 3bbe0e069bc4c24ec5aa164fc094083c31c3ca1c
    </BrowserRouter>
  );
}

export default App;
