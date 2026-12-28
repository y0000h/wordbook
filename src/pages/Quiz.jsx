import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, CardActionArea, LinearProgress } from '@mui/material'
import Blank from '../Blank.jsx'
import Confetti from '../Confetti.jsx'
import PageTop from '../PageTop.jsx'
import QuizResult from '../QuizResult.jsx'
import { isLong } from '../isLong.js'
import { makeQuestions } from '../makeQuestions.js'

const EFFECT_TIME = 400 // 효과를 보여 주고 다음 카드로 넘어가기까지의 시간 (1000이 1초)

// 퀴즈 쪽 (주소: /quiz)
// 스티커: words(단어 목록)를 App에서 받아 온다
function Quiz({ words }) {
  // 스위치 다섯 개: 문제들, 지금 몇 번째인지, 뜻이 보이는지,
  //                고른 답('know' 또는 'unknown', 아직이면 null), 다시 볼 단어들
  const [questions, setQuestions] = useState(() => makeQuestions(words))
  const [step, setStep] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [answer, setAnswer] = useState(null)
  const [reviews, setReviews] = useState([])

  const question = questions[step]

  // 답을 고르면 효과가 끝날 때까지 기다렸다가 다음 카드로 넘어간다
  useEffect(() => {
    if (answer === null) return
    const timer = setTimeout(() => {
      setStep((now) => now + 1)
      setIsOpen(false)
      setAnswer(null)
    }, EFFECT_TIME)
    return () => clearTimeout(timer) // 기다리는 중에 다른 쪽으로 가면 멈춘다
  }, [answer])

  function flip() {
    if (answer === null) setIsOpen(!isOpen)
  }

  function choose(newAnswer) {
    if (answer !== null) return // 빠르게 두 번 눌러도 한 번만 센다
    setAnswer(newAnswer)
    if (newAnswer === 'unknown') setReviews([...reviews, question])
  }

  function restart() {
    setQuestions(makeQuestions(words))
    setStep(0)
    setReviews([])
  }

  // 1. 단어가 하나도 없을 때
  if (questions.length === 0) {
    return (
      <>
        <PageTop tab="퀴즈 - 단어장" title="퀴즈" guide="카드를 뒤집으며 아는 단어를 세어 보는 퀴즈예요." />
        <div className="page page-quiz">
          <Blank title="단어가 없어요">
            <p>단어를 하나라도 추가하면 퀴즈를 풀 수 있어요.</p>
            <Button className="button on-sheet" component={Link} to="/">단어 추가하러 가기</Button>
          </Blank>
        </div>
      </>
    )
  }

  // 2. 문제를 다 풀었을 때
  if (step === questions.length) {
    return <QuizResult total={questions.length} reviews={reviews} onRestart={restart} />
  }

  // 3. 문제를 푸는 중일 때
  const solvedCount = answer === null ? step : step + 1

  let cardClass = 'card quiz-card'
  if (isLong(question.word, question.meaning)) cardClass += ' is-long'
  if (answer === 'unknown') cardClass += ' is-shaking'

  return (
    <>
      <PageTop
        tab="퀴즈 - 단어장"
        title={`퀴즈 ${step + 1}\u00a0/\u00a0${questions.length}`}
        guide={isOpen ? '알고 있던 단어인가요?' : '뜻을 떠올린 다음, 카드를 눌러 확인하세요.'}
      />
      <div className="page page-quiz">
        <LinearProgress
          className="progress"
          variant="determinate"
          aria-label="푼 문제"
          max={questions.length}
          value={solvedCount}
        />
        <Card className="quiz-stage">
          {/* key가 바뀌면 카드를 새로 만든다. 그래서 다음 문제에서 시트가 다시 덮여 있다 */}
          <CardActionArea
            key={question.id}
            className={cardClass}
            aria-expanded={isOpen}
            onClick={flip}
            autoFocus={step > 0}
          >
            <strong className="word">{question.word}</strong>
            {isOpen && (
              <span className="meaning">
                {question.meaning}
                {answer !== null && <span className="mark"> {answer === 'know' ? '✓' : '×'}</span>}
              </span>
            )}
          </CardActionArea>
          {answer === 'know' && <Confetti />}
        </Card>
        <div className="quiz-tools quiz-answers">
          <div>
            {isOpen && <Button className="button" onClick={() => choose('unknown')}>몰라요</Button>}
          </div>
          <div>
            {isOpen && <Button className="button on-sheet" onClick={() => choose('know')}>알아요</Button>}
          </div>
        </div>
      </div>
    </>
  )
}

export default Quiz
