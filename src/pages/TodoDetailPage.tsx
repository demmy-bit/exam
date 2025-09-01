import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const TodoDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState<string>("");
  const [completed, setCompleted] = useState<boolean>(false);

 
  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      const todos: Todo[] = JSON.parse(storedTodos);
      const found = todos.find((t) => t.id === Number(id));
      if (found) {
        setTodo(found);
        setTitle(found.title);
        setCompleted(found.completed);
      } else {
        setError("Todo not found.");
      }
    } else {
      setError("No todos available in storage.");
    }
    setLoading(false);
  }, [id]);

  
  const handleSave = () => {
    if (!todo) return;
    setSaving(true);
    try {
      const storedTodos = localStorage.getItem("todos");
      if (storedTodos) {
        const todos: Todo[] = JSON.parse(storedTodos);
        const updatedTodos = todos.map((t) =>
          t.id === todo.id ? { ...t, title, completed } : t
        );
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
        setTodo({ ...todo, title, completed });
        alert("Todo updated!");
      }
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update.");
    } finally {
      setSaving(false);
    }
  };

  
  const handleDelete = () => {
    if (!todo) return;
    const confirmed = window.confirm(
      "Are you sure you want to delete this todo?"
    );
    if (!confirmed) return;

    try {
      const storedTodos = localStorage.getItem("todos");
      if (storedTodos) {
        const todos: Todo[] = JSON.parse(storedTodos);
        const updatedTodos = todos.filter((t) => t.id !== todo.id);
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
      }
      alert("Todo deleted!");
      navigate("/");
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!todo) return <p>No todo found.</p>;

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
        <button
          onClick={handleSave}
          disabled={saving}
          className="edit-todo__button"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>

        <button
          onClick={() => navigate(-1)}
          className="edit-todo__button edit-todo__button--back"
        >
          ← Back
        </button>

        <button
          onClick={handleDelete}
          className="edit-todo__button edit-todo__button--delete"
        >
          🗑️ Delete
        </button>
      </div>
    </main>
  );
};

export default TodoDetailPage;
