import React from 'react';

// 1. 자식 컴포넌트가 부모에게 전달받을 데이터와 함수의 규격(타입) 지정
interface TodoItemProps {
  todoText: string;
  isCompleted: boolean;
  onToggle: () => void; // 인자 없고 반환값 없는 함수 형태
  onDelete: () => void; // 인자 없고 반환값 없는 함수 형태
}

// 2. Props에 구조 분해 할당과 타입을 붙여 컴포넌트 함수 생성
function TodoItem({ todoText, isCompleted, onToggle, onDelete }: TodoItemProps): React.JSX.Element {
  return (
    <li style={{ marginBottom: '8px' }}>
      <span
        onClick={onToggle}
        style={{
          textDecoration: isCompleted ? 'line-through' : 'none',
          color: isCompleted ? '#aaa' : '#000',
          cursor: 'pointer',
          marginRight: '10px'
        }}
      >
        {todoText}
      </span>
      <button onClick={onDelete}>삭제</button>
    </li>
  );
}

// 부모 컴포넌트에서 import 해서 쓸 수 있도록 내보냅니다.
export default TodoItem;