import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageTop from '../PageTop.jsx'
import { makeQuestions } from '../makeQuestions.js'

// 퀴즈 쪽 (주소: /quiz)
// 스티커: words(단어 목록)를 App에서 받아 온다
function Quiz({ words }) {
  // 스위치 네 개: 문제들, 지금 몇 번째인지, 고른 뜻(아직이면 null), 틀린 문제들
  const [questions, setQuestions] = useState(() => makeQuestions(words))
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState(null)
  const [wrongs, setWrongs] = useState([])

  const question = questions[step]

  function pick(choice) {
    setPicked(choice)
    if (choice !== question.answer) setWrongs([...wrongs, question])
  }

  function goNext() {
    setStep(step + 1)
    setPicked(null)
  }

  function restart() {
    setQuestions(makeQuestions(words))
    setStep(0)
    setPicked(null)
    setWrongs([])
  }

  // 1. 문제를 만들 수 없을 때
  if (questions.length === 0) {
    return (
      <>
        <PageTop tab="퀴즈 - 단어장" title="퀴즈" guide="아직 문제를 낼 수 없어요." />
        <div className="page">
          <p className="empty">뜻이 서로 다른 단어가 두 개는 있어야 해요. <Link to="/">단어 추가하러 가기</Link></p>
        </div>
      </>
    )
  }

  // 2. 문제를 다 풀었을 때
  if (step === questions.length) {
    return (
      <>
        <PageTop
          tab="퀴즈 결과 - 단어장"
          title={`맞은 문제 ${questions.length - wrongs.length} / ${questions.length}`}
          guide={wrongs.length === 0 ? '모두 맞혔어요.' : '틀린 단어를 다시 보세요.'}
        />
        <div className="page">
          <div className="result-tools">
            <div><button type="button" className="button" onClick={restart} autoFocus>다시 풀기</button></div>
            <div><Link className="button" to="/">목록으로 가기</Link></div>
          </div>
          <dl className="pairs is-open">
            {wrongs.map((item) => (
              <div key={item.id}>
                <dt>{item.word}</dt>
                <dd>{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </>
    )
  }

  // 3. 문제를 푸는 중일 때
  const isAnswered = picked !== null
  const isLast = step === questions.length - 1

  return (
    <>
      <PageTop
        tab="퀴즈 - 단어장"
        title={`퀴즈 ${step + 1} / ${questions.length}`}
        guide="단어에 맞는 뜻을 고르세요."
      />
      <div className="page quiz">
        <div className="quiz-left">
          <p className="quiz-word">{question.word}</p>
          <div className="quiz-answer">
            <p role="status">
              {isAnswered && (picked === question.answer ? '맞았어요.' : `틀렸어요. 답: ${question.answer}`)}
            </p>
            {isAnswered && (
              <button type="button" className="button" onClick={goNext} autoFocus>
                {isLast ? '결과 보기' : '다음 문제'}
              </button>
            )}
          </div>
        </div>
        {/* key가 바뀌면 보기를 새로 만든다. 그래서 다음 문제에서 시트가 다시 덮여 있다 */}
        <div className="choices" key={question.id} role="group" aria-label={`${question.word}의 뜻`}>
          {question.choices.map((choice, index) => {
            const isRight = isAnswered && choice === question.answer
            const isWrong = choice === picked && choice !== question.answer
            let className = 'choice'
            if (isRight) className += ' is-right'
            if (isWrong) className += ' is-wrong'
            return (
              <button
                type="button"
                key={choice}
                className={className}
                disabled={isAnswered}
                onClick={() => pick(choice)}
                autoFocus={index === 0 && step > 0}
              >
                {/* 아래에는 빨간 글자, 그 위에는 시트. 정답이면 시트가 걷힌다 */}
                <span className="choice-under">{choice}{isRight && ' ✓'}</span>
                <span className="choice-sheet" aria-hidden="true">{choice}{isWrong && ' ×'}</span>
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default Quiz
