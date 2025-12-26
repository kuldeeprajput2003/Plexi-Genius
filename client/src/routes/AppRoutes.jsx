import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import DashboardPage from "../pages/DashboardPage";
import EmployeesPage from "../pages/EmployeesPage";
import TasksPage from "../pages/TasksPage";
import ProtectedRoute from "../components/common/ProtectedRoute";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Login />} />

    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      }
    />

    <Route
      path="/employees"
      element={
        <ProtectedRoute>
          <EmployeesPage />
        </ProtectedRoute>
      }
    />

    <Route
      path="/tasks"
      element={
        <ProtectedRoute>
          <TasksPage />
        </ProtectedRoute>
      }
    />
  </Routes>
);

export default AppRoutes;

