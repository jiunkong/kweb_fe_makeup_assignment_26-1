import React, { useState } from 'react';
import { createTodo } from '../api/todoApi';

const TodoInput = ({ onTodoAdded }) => {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await createTodo(title);
      setTitle('');
      onTodoAdded(); // 목록 새로고침
    } catch (error) {
      console.error('할 일 생성에 실패했습니다:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="todo-input"
        placeholder="새로운 할 일을 입력하세요..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isSubmitting}
      />
      <button type="submit" className="add-btn" disabled={isSubmitting}>
        {isSubmitting ? '추가 중...' : '추가'}
      </button>
    </form>
  );
};

export default TodoInput;
