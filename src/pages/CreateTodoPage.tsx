import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CreateTodoForm.css"; 

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const CreateTodoForm: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState<string>("");
  const [completed, setCompleted] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      
      const storedTodos = localStorage.getItem("todos");
      let todos: Todo[] = storedTodos ? JSON.parse(storedTodos) : [];

      
      const newId = todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;

      const newTodo: Todo = {
        userId: 1,
        id: newId,
        title,
        completed,
      };

      
      todos.push(newTodo);
      localStorage.setItem("todos", JSON.stringify(todos));

      alert("Todo created!");
      navigate("/");
    } catch (err) {
      console.error("Creation failed", err);
      alert("Failed to create todo.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="create-todo">
      <h2 className="create-todo__heading">Create New Todo</h2>

      <form onSubmit={handleSubmit} className="create-todo__form">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="create-todo__input"
          placeholder="Enter todo title"
          required
        />

        <label className="create-todo__checkbox-label">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
            className="create-todo__checkbox"
          />
          Completed
        </label>

        <div className="create-todo__actions">
          <button
            type="submit"
            disabled={saving}
            className="create-todo__button"
          >
            {saving ? "Creating..." : "Create Todo"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="create-todo__button create-todo__button--back"
          >
            ← Back
          </button>
        </div>
      </form>
    </main>
  );
};

export default CreateTodoForm;



