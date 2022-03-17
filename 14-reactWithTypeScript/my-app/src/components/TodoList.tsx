import React from 'react';
import styled from 'styled-components';

const TodoListStyle = styled.ul`
  list-style: none;
  width: 90%;
  max-width: 40rem;
  margin: 2rem auto;
  padding: 0;

  li {
    margin: 1rem 0;
    padding: 1rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.26);
    border-radius: 6px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
`;

interface TodoListProps {
  items: { id: string; text: string }[];
  onDeleteTodo: (todoId: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ items, onDeleteTodo }) => {
  return (
    <TodoListStyle>
      {items.map(({ id, text }) => (
        <li key={id}>
          <span>{text}</span>
          <button onClick={onDeleteTodo.bind(null, id)}>DELETE</button>
        </li>
      ))}
    </TodoListStyle>
  );
};

export default TodoList;
