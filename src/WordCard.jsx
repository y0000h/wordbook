import { useState } from 'react'
import { Button, Card, CardActionArea, IconButton } from '@mui/material'
import { isLong } from './isLong.js'

// 블록(컴포넌트): 단어 카드 한 장
// 스티커(props): word(단어), meaning(뜻), done(외웠는지), isNew(방금 추가했는지)와
//               onToggleDone, onDelete(단추를 누르면 부를 함수)를 밖에서 받아 온다
function WordCard({ word, meaning, done, isNew, onToggleDone, onDelete }) {
  // 스위치(useState): 뜻이 보이는지(true) 숨었는지(false) 기억한다. 처음에는 숨김
  const [isOpen, setIsOpen] = useState(false)
  // 스위치: 지우기를 눌러서 접히는 중인지 기억한다
  const [isLeaving, setIsLeaving] = useState(false)

  let className = 'row'
  if (isLong(word, meaning)) className += ' is-long'
  if (done) className += ' is-done'
  if (isLeaving) className += ' is-leaving'
  else if (isNew) className += ' is-new'

  // 접히는 효과가 끝난 다음에 목록에서 진짜로 지운다
  function handleAnimationEnd() {
    if (isLeaving) onDelete()
  }

  return (
    <Card component="li" className={className} onAnimationEnd={handleAnimationEnd}>
      <div className="row-inner">
        <CardActionArea className="card" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          <strong className="word">{word}</strong>
          {isOpen && <span className="meaning">{meaning}</span>}
        </CardActionArea>
        <Button
          variant="text"
          className="tool done-button"
          aria-pressed={done}
          aria-label={`${word} 외웠어요`}
          onClick={onToggleDone}
        >
          <span className="check" aria-hidden="true">{done && '✓'}</span>
          <span className="tool-text">외웠어요</span>
        </Button>
        <IconButton
          className="tool delete-button"
          aria-label={`${word} 지우기`}
          onClick={() => setIsLeaving(true)}
        >
          <span className="tool-text">지우기</span>
          <span className="cross" aria-hidden="true">×</span>
        </IconButton>
      </div>
    </Card>
  )
}

export default WordCard
