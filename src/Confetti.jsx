import { useState } from 'react'

const colors = ['var(--tab-list)', 'var(--tab-about)', 'var(--pen)', '#f2b705']

// 색종이 조각마다 날아갈 곳(x, y)과 도는 각도(turn)를 정한다
function makePieces() {
  return Array.from({ length: 28 }, (_, index) => {
    const angle = Math.random() * Math.PI * 2
    const distance = 90 + Math.random() * 190
    return {
      '--x': `${Math.cos(angle) * distance}px`,
      '--y': `${Math.sin(angle) * distance}px`,
      '--turn': `${Math.random() * 720 - 360}deg`,
      background: colors[index % colors.length],
    }
  })
}

// 블록: 카드 가운데에서 한 번 터지는 색종이. 움직임은 index.css의 confetti에 있다
function Confetti() {
  const [pieces] = useState(makePieces)

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((style, index) => (
        <span key={index} style={style} />
      ))}
    </div>
  )
}

export default Confetti
