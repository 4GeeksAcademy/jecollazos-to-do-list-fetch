import React from 'react'

function TodoItem({ tarea, onDelete }) {
  const tareaId = tarea.id || tarea.todo_id;

  return (
    <li className='todo-item'>
      <span className='todo-item-text'>{tarea.label}</span>

      <button
      onClick={() => onDelete(tarea.id)}
      className='todo-item-delete'
      >
        &times; 
      </button>
    </li>        
  );
}

export default TodoItem;