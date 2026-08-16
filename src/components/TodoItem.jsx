import React from 'react';
import { updateTodo, deleteTodo } from '../api/todoApi';

const TodoItem = ({ todo, onTodoChanged }) => {


  const handleToggle = async () => {
    try {
      await updateTodo(todo.id, { completed: !todo.completed });
      onTodoChanged();
    } catch (error) {
      console.error('할 일 상태 업데이트에 실패했습니다:', error);
    }
  };


  const handleDelete = async () => {
    try {
      await deleteTodo(todo.id);
      onTodoChanged();
    } catch (error) {
      console.error('할 일 삭제에 실패했습니다:', error);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="checkbox-container">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
        />
        <span className="checkmark"></span>
      </label>
      <div className="todo-content">
        <span className="todo-title">{todo.title}</span>
      </div>
      <button className="delete-btn" onClick={handleDelete}>
        삭제
      </button>
    </div>
  );
};

export default TodoItem;
