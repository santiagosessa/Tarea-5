import { useState, useRef, useMemo, useCallback, useEffect } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <span className="todo-text">{todo.text}</span>
      <div className="todo-actions">
        <button className="btn-toggle" onClick={() => toggleTodo(todo.id)}>
          {todo.completed ? 'Desmarcar' : 'Completar'}
        </button>
        <button className="btn-delete" onClick={() => deleteTodo(todo.id)}>
          Eliminar
        </button>
      </div>
    </li>
  );
}

function App() {
  const [todos, setTodos] = useLocalStorage('tareas', []);
  const [inputValue, setInputValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const toggleTodo = useCallback((id) => {
    setTodos(prevTodos => 
      prevTodos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, [setTodos]);

  const deleteTodo = useCallback((id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, [setTodos]);

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => 
      todo.text.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [todos, searchValue]);

  const completedCount = todos.filter(t => t.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="app-container">
      <h1>Mis Tareas</h1>
      
      <div className="stats">
        <span>Completadas: <strong>{completedCount}</strong></span>
        <span>Pendientes: <strong>{pendingCount}</strong></span>
      </div>

      <div className="search-container">
        <input 
          type="text" 
          placeholder="Buscar tareas..." 
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="search-input"
        />
      </div>

      <form onSubmit={handleAddTodo} className="add-form">
        <input 
          ref={inputRef}
          type="text" 
          placeholder="Nueva tarea..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="add-input"
        />
        <button type="submit" className="btn-add">Agregar</button>
      </form>

      <ul className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty-message">No hay tareas para mostrar.</p>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem 
              key={todo.id} 
              todo={todo} 
              toggleTodo={toggleTodo} 
              deleteTodo={deleteTodo} 
            />
          ))
        )}
      </ul>
    </div>
  )
}

export default App
