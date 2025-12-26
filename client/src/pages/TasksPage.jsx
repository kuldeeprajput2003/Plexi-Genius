import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../api/taskApi";

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedEmployee: "",
    priority: "Medium",
    deadline: "",
    status: "Pending",
  });

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addTask = async () => {
    await createTask(form);
    setForm({
      title: "",
      description: "",
      assignedEmployee: "",
      priority: "Medium",
      deadline: "",
      status: "Pending",
    });
    loadTasks();
  };

  const handleStatusUpdate = async (id, status) => {
    await updateTask(id, { status });
    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    loadTasks();
  };

  return (
    <div className="container mt-4">
      <h3>Tasks</h3>

      <input
        className="form-control mb-2"
        name="title"
        placeholder="Task Title"
        value={form.title}
        onChange={handleChange}
      />
      <input
        className="form-control mb-2"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <input
        className="form-control mb-2"
        name="assignedEmployee"
        placeholder="Assigned Employee"
        value={form.assignedEmployee}
        onChange={handleChange}
      />
      <select
        className="form-control mb-2"
        name="priority"
        value={form.priority}
        onChange={handleChange}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input
        type="date"
        className="form-control mb-2"
        name="deadline"
        value={form.deadline}
        onChange={handleChange}
      />
      <button className="btn btn-primary mb-3" onClick={addTask}>
        Add Task
      </button>

      <ul className="list-group">
        {tasks.map((task) => (
          <li
            key={task._id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{task.title}</strong> - {task.assignedEmployee} - {task.priority} - {task.status}
              <div>{task.description}</div>
              <div>Deadline: {new Date(task.deadline).toLocaleDateString()}</div>
            </div>
            <div>
              {task.status !== "Completed" && (
                <>
                  <button
                    className="btn btn-success btn-sm me-1"
                    onClick={() => handleStatusUpdate(task._id, "In Progress")}
                  >
                    In Progress
                  </button>
                  <button
                    className="btn btn-primary btn-sm me-1"
                    onClick={() => handleStatusUpdate(task._id, "Completed")}
                  >
                    Completed
                  </button>
                </>
              )}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(task._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TasksPage;
