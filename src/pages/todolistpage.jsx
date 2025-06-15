import EditTodoForm from "../components/edittodoform";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import "../styles/TodoListPage.css";
//import "../styles/Todolistpage.css";

const TodoListPage = () => {
  const [todos, setTodos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 10;

  const updateLocalStorage = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos));
    setTodos(newTodos);
  };

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    } else {
      fetch("https://jsonplaceholder.typicode.com/todos")
        .then((res) => res.json())
        .then((data) => {
          setTodos(data);
          localStorage.setItem("todos", JSON.stringify(data));
        });
    }
  }, []);

  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/todos")
  //     .then((res) => res.json())
  //     .then((data) => setTodos(data));
  // }, []);

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "completed"
        ? todo.completed
        : !todo.completed;

    return matchesSearch && matchesFilter;
  });

  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const currentTodos = filteredTodos.slice(indexOfFirstTodo, indexOfLastTodo);
  const totalPages = Math.ceil(filteredTodos.length / todosPerPage);
  const [editingTodoId, setEditingTodoId] = useState(null);

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <main className="todo">
      <header className="todo__header">
        <h1 className="todo-header__title">📝 My Todo App</h1>
      </header>
      <section className="todo__content">
      <Link to="/new">
        <button className="todo__add-button">➕ Add New Todo</button>
      </Link>
      <div className="todo__controls">
        <input
          type="text"
          placeholder="Search todos..."
          className="todo__search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="todo__filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="incomplete">Incomplete</option>
        </select>
      </div>
      {/* <CreateTodoForm
        onAdd={(newTodo) => {
          const updated = [newTodo, ...todos];
          updateLocalStorage(updated);
        }}
      /> */}

      <ul className="todo__list">
        {currentTodos.map((todo) => (
          <li
            className="todo__item"
            key={todo.id}
            style={{ marginBottom: "1rem" }}
          >
            {editingTodoId === todo.id ? (
              <EditTodoForm
                todo={todo}
                onUpdate={(updatedTodo) => {
                  const updated = todos.map((t) =>
                    t.id === updatedTodo.id ? updatedTodo : t
                  );
                  updateLocalStorage(updated);
                  setEditingTodoId(null);
                }}
                onCancel={() => setEditingTodoId(null)}
              />
            ) : (
              <>
                <Link
                  className="todo__link"
                  to={`/todos/${todo.id}`}
                  style={{ textDecoration: "none" }}
                >
                  <strong className="todo__title">{todo.title}</strong> –{" "}
                  {todo.completed ? "✅ Completed" : "❌ Incomplete"}
                </Link>
               <div className="todo__actions">  
                <button
                  className="todo__edit-btn"
                  onClick={() => setEditingTodoId(todo.id)}
                >
                  Edit
                </button>
                <button
                  className="todo__delete-btn"
                  onClick={() => {
                    const updated = todos.filter((t) => t.id !== todo.id);
                    updateLocalStorage(updated);
                  }}
                >
                  Delete
                </button>
               </div>
              </>
            )}
          </li>
        ))}
      </ul>

      <div className="todo_pagination" style={{ marginTop: "1rem" }}>
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className="todo__page-btn"
        >
          Prev
        </button>
        <span className="todo__page-info">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="todo__page-btn"
        >
          Next
        </button>
      </div>
       </section>
    </main>
  );
};

export default TodoListPage;
