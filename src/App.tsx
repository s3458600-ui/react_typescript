import React, { useState } from 'react';
// 분리한 자식 컴포넌트 파일을 가져옵니다.
import TodoItem from './components/TodoItem';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App(): React.JSX.Element {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState<string>('');

  const handleAddTodo = (e: React.FormEvent): void => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false
    };

    setTodos([...todos, newTodo]);
    setInputText('');
  };

  const handleToggleTodo = (id: number): void => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: number): void => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div style={{ padding: '20px', textAlign: 'left' }}>
      <h2>💡 React 버셀 배포</h2>
      <p>- React와 Typescript를 적용한 페이지입니다.</p>
      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          value={inputText}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputText(e.target.value)}
          placeholder="할 일을 입력하세요"
          required
        />&nbsp;
        <button type="submit">추가</button>
      </form>

      <ul>
        {/* 만약 자식 컴포넌트에 넘겨줄Props가 누락되거나 오타가 나면 tsc 빌드 시점에서 차단합니다 */}
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todoText={todo.text}
            isCompleted={todo.completed}
            onToggle={() => handleToggleTodo(todo.id)}
            onDelete={() => handleDeleteTodo(todo.id)}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;