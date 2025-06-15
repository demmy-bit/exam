
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const TodoDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const handleDelete = async () => {
    const confirmed = confirm("Are you sure you want to delete this todo?");
    if (!confirmed) return;

    try {
      await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: "DELETE",
      });
      alert("Todo deleted (simulated)!");
      navigate("/");
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete.");
    }
  };

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTodo(data);
        setTitle(data.title);
        setCompleted(data.completed);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load todo:", err);
        setError("Failed to load todo.");
        setLoading(false);
      });
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...todo,
            title,
            completed,
          }),
        }
      );
      const updated = await res.json();
      setTodo(updated);
      alert("Todo updated!");
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="edit-todo">
  <h2 className="edit-todo__heading">Edit Todo #{todo.id}</h2>
  
  <div className="edit-todo__form">
    <input
      type="text"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      className="edit-todo__input"
      placeholder="Update title"
    />

    <label className="edit-todo__checkbox-label">
      <input
        type="checkbox"
        checked={completed}
        onChange={(e) => setCompleted(e.target.checked)}
        className="edit-todo__checkbox"
      />
      Completed
    </label>
  </div>

  <div className="edit-todo__actions">
    <button onClick={handleSave} disabled={saving} className="edit-todo__button">
      {saving ? "Saving..." : "Save Changes"}
    </button>

    <button onClick={() => navigate(-1)} className="edit-todo__button edit-todo__button--back">
      ← Back
    </button>

    <button onClick={handleDelete} className="edit-todo__button edit-todo__button--delete">
      🗑️ Delete
    </button>
  </div>
</main>
  );
};

export default TodoDetailPage;
