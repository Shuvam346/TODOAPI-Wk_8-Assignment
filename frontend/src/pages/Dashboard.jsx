import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import ErrorBar from "../components/ErrorBar";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

export default function Dashboard() {
  const { logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handle = (e) => (e.status === 401 ? logout() : setError(e.message));

  useEffect(() => {
    api("/tasks").then((d) => setTasks(Array.isArray(d) ? d : d.tasks || []))
      .catch(handle).finally(() => setLoading(false));
  }, []);

  const addTask = async (payload) => {
    try { const t = await api("/tasks", { method: "POST", body: payload }); setTasks((p) => [t.task || t, ...p]); }
    catch (e) { handle(e); }
  };
  const update = async (id, body) => {
    try {
      const u = await api(`/tasks/${id}`, { method: "PUT", body });
      setTasks((p) => p.map((t) => (t._id === id ? (u.task || u) : t)));
    } catch (e) { handle(e); }
  };
  const toggle = (task) => update(task._id, { isCompleted: !task.isCompleted });
  const remove = async (id) => {
    try { await api(`/tasks/${id}`, { method: "DELETE" }); setTasks((p) => p.filter((t) => t._id !== id)); }
    catch (e) { handle(e); }
  };

  return (
    <main className="dashboard">
      <header><h1>My Tasks</h1><button onClick={logout}>Log out</button></header>
      <ErrorBar message={error} onClose={() => setError("")} />
      <TaskForm onAdd={addTask} />
      <section className="grid" aria-busy={loading}>
        {loading
          ? [1, 2, 3].map((i) => <div key={i} className="skeleton" />)
          : tasks.length === 0
          ? <p>No tasks yet.</p>
          : tasks.map((t) => <TaskCard key={t._id} task={t} onToggle={toggle} onSave={update} onDelete={remove} />)}
      </section>
    </main>
  );
}