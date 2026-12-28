import { NavLink } from 'react-router-dom'

// 블록: 맨 위 메뉴 띠. 어느 쪽에 가도 그대로 남아 있다
// 탭의 색은 index.css의 --tab-list, --tab-quiz, --tab-about에서 정한다
// NavLink는 Link와 같은데, 지금 보고 있는 쪽에 표시(aria-current)를 자동으로 붙여 준다
function Menu() {
  return (
    <header className="menu">
      <h1>단어장</h1>
      <nav aria-label="메뉴">
        <NavLink className="tab tab-list" to="/">목록</NavLink>
        <NavLink className="tab tab-quiz" to="/quiz">퀴즈</NavLink>
        <NavLink className="tab tab-about" to="/about">소개</NavLink>
      </nav>
    </header>
  )
}

export default Menu
