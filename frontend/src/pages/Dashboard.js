import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    const token = localStorage.getItem("token");
    setLoading(true);

    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!title) {
        toast.warning("Task title required");
        return;
    }

    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/tasks",
      { title, priority },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    toast.success("Task added");
    setTitle("");
    setPriority("Low");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    const token = localStorage.getItem("token");

    await axios.delete(
      `http://localhost:5000/api/tasks/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    toast.info("Task deleted");
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar onLogout={logout} />

      <div className="flex justify-center p-6">
        <div className="max-w-2xl w-full bg-slate-800 rounded-xl shadow-xl p-6">

          <h2 className="text-xl font-bold mb-4">Your Tasks</h2>

          {/* ADD TASK */}
          <div className="flex gap-2 mb-6">
            <input
              className="flex-1 bg-slate-700 text-white placeholder-gray-400 border border-slate-600 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="New Task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="bg-slate-700 text-white border border-slate-600 p-2 rounded"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button
              onClick={addTask}
              className="bg-blue-500 px-4 rounded hover:bg-blue-600 transition"
            >
              Add
            </button>
          </div>

          {/* TASK LIST */}
          {loading ? (
            <p className="text-gray-400 text-center">
              Loading tasks...
            </p>
          ) : tasks.length === 0 ? (
            <p className="text-gray-400 text-center">
              No tasks yet. Add your first task 👆
            </p>
          ) : (
            <ul className="space-y-2">
              {tasks.map((task) => (
                <li
                  key={task._id}
                  className="bg-slate-700 p-3 rounded-lg hover:bg-slate-600 transition flex justify-between items-center"
                >
                  <span>{task.title}</span>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        task.priority === "High"
                          ? "bg-red-600"
                          : task.priority === "Medium"
                          ? "bg-yellow-500 text-black"
                          : "bg-green-600"
                      }`}
                    >
                      {task.priority}
                    </span>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="text-red-400 hover:text-red-500 transition"
                      title="Delete task"
                    >
                      🗑️
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
