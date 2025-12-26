import { useState, useEffect } from "react";
import { getEmployees, createEmployee, deleteEmployee } from "../api/employeeApi";

const EmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    status: "Active",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load employees on page load
  const loadEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!formData.name || !formData.email) {
      setError("Name and Email are required!");
      setLoading(false);
      return;
    }

    try {
      await createEmployee(formData);
      setSuccess("Employee added successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "",
        status: "Active",
      });
      loadEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add employee.");
    } finally {
      setLoading(false);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Delete employee
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await deleteEmployee(id);
      loadEmployees();
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h3 className="mb-4">Employees</h3>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          name="name"
          className="form-control mb-2"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          className="form-control mb-2"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          className="form-control mb-2"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <input
          type="text"
          name="department"
          className="form-control mb-2"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
        />
        <select
          name="status"
          className="form-control mb-3"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button className="btn btn-success w-100" type="submit" disabled={loading}>
          {loading ? <span className="spinner-border spinner-border-sm"></span> : "Add Employee"}
        </button>
      </form>

      <h5>Employee List</h5>
      <ul className="list-group">
        {employees.map((emp) => (
          <li key={emp._id} className="list-group-item d-flex justify-content-between">
            <div>
              <strong>{emp.name}</strong> | {emp.email} | {emp.department} | {emp.status}
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmployeesPage;
