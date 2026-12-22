import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await onAdd({ title, description, dueDate: dueDate || undefined });
    setTitle(""); setDescription(""); setDueDate("");
  };

  return (
    <form onSubmit={submit} className="task-form">
      <label htmlFor="title">Title</label>
      <input id="title" required maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} />
      <label htmlFor="desc">Description</label>
      <textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} />
      <label htmlFor="due">Due date</label>
      <input id="due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      <button>Add task</button>
    </form>
  );
}