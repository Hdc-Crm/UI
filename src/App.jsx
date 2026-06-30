/** @format */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import NewLead from "./pages/NewLead";
import Deals from "./pages/Deals";
import Tasks from "./pages/Tasks";
import Activity from "./pages/Activity";

function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}

export default App;
