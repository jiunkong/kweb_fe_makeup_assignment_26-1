import React from 'react';

const ReviewPage = () => {
  return (
    <div className="review-page">
      <h2>스터디 회고</h2>
      <div className="review-content">
        <section>
          <h3>이번 과제에서 배운 것</h3>
          <ul>
            <li>useState — 값이 바뀌면 컴포넌트가 다시 실행돼서 화면이 다시 그려진다는 원리</li>
            <li>useEffect — 컴포넌트 처음 뜰 때 한 번만 실행 (무한루프 방지용)</li>
            <li>props로 함수 내려주기 — 자식이 부모 state를 못 바꾸니, 부모가 "바꾸는 함수 자체"를 내려줘서 우회</li>
            <li>map() + key — 배열을 컴포넌트로 바꿀 때, key가 있어야 React가 각 항목을 구분함</li>
          </ul>
        </section>

        <section>
          <h3>막혔던 부분과 해결 과정</h3>
          <p>main.jsx 와 App.jsx 안의 {'<main>'} 태그를 착각해서 엉뚱한 파일에 코드 작성함 - JSX 안 변수는 그게 정의된 함수 스코프 밖에선 못 쓴다는 걸 깨달음</p>
          <p>{'${id}'} 템플릿 리터럴 문법을  처음 봐서 함수 호출인 줄 착각함 - 문자열 안에 변수 값을 끼우는 문법이라는 걸 알게 됨</p>
          <p>JSON.stringify가 왜 필요한지 몰랐음 - fetch가 객체를 못 보내고 문자열만 보낼 수 있어서 필요하다는 걸 이해함</p>
        </section>

        <section>
          <h3>새롭게 알게 된 개념</h3>
          <ul>
            <li><strong>try/catch/finally</strong> — finally는 성공/실패 상관없이 무조건 실행 (로딩 상태 관리에 사용)</li>
            <li><strong>async/await</strong> — 비동기 함수가 끝날 때까지 기다렸다가 다음 코드 실행 (fetch API와 함께 사용)</li>
            <li><strong>fetch API</strong> — 브라우저 내장 함수로, 서버와 통신할 때 사용 (GET, POST, PATCH, DELETE 등)</li>
            <li><strong>React 컴포넌트 구조</strong> — TodoPage(상위) → TodoList(중간) → TodoItem(하위)로 props를 내려주며, 상위에서 상태를 관리하고 하위에서 이벤트를 발생시켜 상태를 바꾸는 구조</li>
            <li><strong>React 조건부 렌더링</strong> — 삼항 연산자나 && 연산자를 사용하여 특정 조건에 따라 컴포넌트를 렌더링하거나 숨김</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default ReviewPage;
