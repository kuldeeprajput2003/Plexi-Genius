import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './pages/Login';
import EmployeesPage from "./pages/EmployeesPage";
import Task from "./pages/TasksPage";
import TasksPage from "./pages/TasksPage";
import AdminDashboard from "./pages/DashboardPage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/employees" element={<EmployeesPage/>} />
        <Route path="/tasks" element={<TasksPage/>}/>
        <Route path="dashboard" element={<AdminDashboard/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
