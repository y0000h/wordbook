import { useState } from 'react'

// 블록(컴포넌트): 단어 카드 한 장
// 스티커(props): word(단어), meaning(뜻)을 밖에서 받아 온다
function WordCard({ word, meaning }) {
  // 스위치(useState): 뜻이 보이는지(true) 숨었는지(false) 기억한다. 처음에는 숨김
  const [isOpen, setIsOpen] = useState(false)

  return (
    <button type="button" className="card" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
      <strong className="word">{word}</strong>
      {isOpen && <span className="meaning">{meaning}</span>}
    </button>
  )
}

export default WordCard
