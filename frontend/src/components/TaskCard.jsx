import { useState } from "react";

export default function TaskCard({ task, onToggle, onSave, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");

  const save = async () => { await onSave(task._id, { title, description }); setEditing(false); };

  return (
    <article className={`card ${task.isCompleted ? "done" : ""}`}>
      {editing ? (
        <>
          <input aria-label="Edit title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea aria-label="Edit description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <button onClick={save}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <small>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}</small>
          <div className="actions">
            <label>
              <input type="checkbox" checked={task.isCompleted} onChange={() => onToggle(task)} /> Completed
            </label>
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => onDelete(task._id)}>Delete</button>
          </div>
        </>
      )}
    </article>
  );
}