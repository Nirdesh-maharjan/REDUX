// app/components/TodoList.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAppDispatch, useFilteredTodos, useTodos } from '../redux/hooks';
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  updateTodo,
  setFilter,
  clearCompleted,
  TodoFilter,
} from '../redux/features/todos/todoslice';

export default function TodoList() {
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  
  const dispatch = useAppDispatch();
  const { items, filter, loading } = useTodos();
  const filteredTodos = useFilteredTodos();

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('todos', JSON.stringify(items));
    }
  }, [items]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      dispatch(addTodo(newTodo.trim()));
      setNewTodo('');
    }
  };

  const handleEditStart = (todo: { id: string; text: string }) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const handleEditSave = (id: string) => {
    if (editText.trim()) {
      dispatch(updateTodo({ id, text: editText.trim() }));
    }
    setEditingId(null);
  };

  const activeTodoCount = items.filter(todo => !todo.completed).length;
  const completedCount = items.length - activeTodoCount;

  return (
    <div className="todo-container">
      <h2>Todo List Example</h2>

      {/* Add Todo Form */}
      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button type="submit" className="btn btn-primary">
          Add Todo
        </button>
      </form>

      {/* Filter Buttons */}
      <div className="todo-filters">
        {(['all', 'active', 'completed'] as TodoFilter[]).map((filterType) => (
          <button
            key={filterType}
            onClick={() => dispatch(setFilter(filterType))}
            className={`filter-btn ${filter === filterType ? 'active' : ''}`}
          >
            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
          </button>
        ))}
        
        {completedCount > 0 && (
          <button
            onClick={() => dispatch(clearCompleted())}
            className="filter-btn clear"
          >
            Clear Completed ({completedCount})
          </button>
        )}
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty-message">
            {filter === 'all' 
              ? 'No todos yet. Add one above!' 
              : filter === 'active' 
                ? 'No active todos!' 
                : 'No completed todos!'}
          </p>
        ) : (
          <ul>
            {filteredTodos.map((todo) => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                {editingId === todo.id ? (
                  <div className="todo-edit">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-input"
                      autoFocus
                    />
                    <button
                      onClick={() => handleEditSave(todo.id)}
                      className="btn btn-success btn-small"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="btn btn-secondary btn-small"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="todo-content">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => dispatch(toggleTodo(todo.id))}
                      className="todo-checkbox"
                    />
                    <span className="todo-text">{todo.text}</span>
                    <span className="todo-date">
                      {new Date(todo.createdAt).toLocaleDateString()}
                    </span>
                    <div className="todo-actions">
                      <button
                        onClick={() => handleEditStart(todo)}
                        className="btn btn-warning btn-small"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => dispatch(deleteTodo(todo.id))}
                        className="btn btn-danger btn-small"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Todo Stats */}
      <div className="todo-stats">
        <p>Total: {items.length}</p>
        <p>Active: {activeTodoCount}</p>
        <p>Completed: {completedCount}</p>
      </div>
    </div>
  );
}