import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTasks } from "../api/taskApi";
import { getEmployees } from "../api/employeeApi";

const AdminDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const taskRes = await getTasks();
    const empRes = await getEmployees();
    setTasks(taskRes.data);
    setEmployees(empRes.data);
  };

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => t.status === "Pending").length;
  const completedTasks = tasks.filter(t => t.status === "Completed").length;
  const totalEmployees = employees.length;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Dashboard Cards */}
      <div className="row g-3 mb-4">

        {/* Total Employees (Clickable) */}
        <div className="col-md-3">
          <div
            className="card text-white bg-primary h-100"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/employees")}
          >
            <div className="card-body">
              <h5 className="card-title">Total Employees</h5>
              <p className="card-text fs-3">{totalEmployees}</p>
            </div>
          </div>
        </div>

        {/* Total Tasks */}
        <div className="col-md-3">
          <div
            className="card text-white bg-success h-100"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/tasks")}
          >
            <div className="card-body">
              <h5 className="card-title">Total Tasks</h5>
              <p className="card-text fs-3">{totalTasks}</p>
            </div>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="col-md-3">
          <div className="card text-white bg-warning h-100">
            <div className="card-body">
              <h5 className="card-title">Pending Tasks</h5>
              <p className="card-text fs-3">{pendingTasks}</p>
            </div>
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="col-md-3">
          <div className="card text-white bg-info h-100">
            <div className="card-body">
              <h5 className="card-title">Completed Tasks</h5>
              <p className="card-text fs-3">{completedTasks}</p>
            </div>
          </div>
        </div>

      </div>

      {/* Employees Table */}
      <div className="mb-4">
        <h4>Employees</h4>
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tasks Table */}
      <div>
        <h4>Tasks</h4>
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>Title</th>
              <th>Assigned Employee</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Deadline</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task._id}>
                <td>{task.title}</td>
                <td>{task.assignedEmployee}</td>
                <td>{task.priority}</td>
                <td>
                  <span className={`badge ${
                    task.status === "Pending"
                      ? "bg-warning"
                      : task.status === "In Progress"
                      ? "bg-primary"
                      : "bg-success"
                  }`}>
                    {task.status}
                  </span>
                </td>
                <td>
                  {task.deadline
                    ? new Date(task.deadline).toLocaleDateString()
                    : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
