import React, { useState } from "react";
import "../styles/edittodoform.css"; 


export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}


interface EditTodoFormProps {
  todo: Todo;
  onUpdate: (todo: Todo) => void;
  onCancel: () => void;
}

const EditTodoForm: React.FC<EditTodoFormProps> = ({ todo, onUpdate, onCancel }) => {
  const [title, setTitle] = useState<string>(todo.title);
  const [completed, setCompleted] = useState<boolean>(todo.completed);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const updatedTodo: Todo = {
      ...todo,
      title,
      completed,
    };

    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedTodo),
        }
      );

      if (!res.ok) throw new Error("Update failed");

      const data: Todo = await res.json();
      onUpdate(data); // Update in parent
      onCancel(); // Close edit mode
    } catch (err) {
      console.error("Error updating todo:", err);
      alert("Failed to update todo.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo__edit-form">
      <input
        type="text"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        required
        className="todo__edit-input"
        placeholder="Update title"
      />

      <select
        value={completed.toString()}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          setCompleted(e.target.value === "true")
        }
        className="todo__edit-select"
      >
        <option value="false">Incomplete</option>
        <option value="true">Completed</option>
      </select>

      <button type="submit" className="todo__edit-save-button">
        Save
      </button>

      <button
        type="button"
        onClick={onCancel}
        className="todo__edit-cancel-button"
      >
        Cancel
      </button>
    </form>
  );
};

export default EditTodoForm;
