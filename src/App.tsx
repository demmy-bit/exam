import React from 'react';
import './App.css'; // Import your global styles  
import { Routes, Route } from 'react-router-dom';
import TodoListPage from './pages/todolistpage';
import TodoDetailPage from './pages/TodoDetailPage';
import NotFoundPage from './pages/notfoundpage';
import NewTodoPage from "./pages/CreateTodoPage";

const BrokenPage = () => {
  throw new Error('Intentional Error!');
};


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<TodoListPage />} />
      <Route path="/todos/:id" element={<TodoDetailPage />} />
      <Route path="/broken" element={<BrokenPage />} />
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/new" element={<NewTodoPage />} />
    </Routes>
  );
};

export default App;
