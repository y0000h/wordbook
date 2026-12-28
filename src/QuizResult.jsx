import { Link } from 'react-router-dom'
import { Button } from '@mui/material'
import Blank from './Blank.jsx'
import PageTop from './PageTop.jsx'
import { isLong } from './isLong.js'
import useCountUp from './useCountUp.js'

// 블록: 퀴즈를 다 풀었을 때 나오는 결과
// 스티커: total(푼 단어 개수), reviews(몰라요를 누른 단어들), onRestart(다시 풀기를 누르면 부를 함수)
function QuizResult({ total, reviews, onRestart }) {
  const knownCount = total - reviews.length
  const number = useCountUp(knownCount)

  return (
    <>
      <PageTop
        tab="퀴즈 결과 - 단어장"
        title="다 풀었어요"
        guide={reviews.length === 0 ? '모두 아는 단어예요.' : '몰라요를 누른 단어를 아래에 모았어요.'}
      />
      <div className="page page-quiz">
        <div className="score">
          <p className="score-name" aria-hidden="true">아는 단어</p>
          {/* 화면 읽기 프로그램은 올라가는 숫자 대신 aria-label의 마지막 숫자만 읽는다 */}
          <p className="score-number" role="img" aria-label={`아는 단어 ${total}개 중 ${knownCount}개`}>
            {number}
            <span className="score-total">{`\u00a0/\u00a0${total}`}</span>
          </p>
        </div>
        <div className="quiz-tools">
          <div><Button className="button" onClick={onRestart} autoFocus>다시 풀기</Button></div>
          <div><Button className="button on-sheet" component={Link} to="/">목록으로 가기</Button></div>
        </div>
        {reviews.length === 0 ? (
          <Blank title="다시 볼 단어가 없어요">
            <p>목록에 새 단어를 추가하고 또 풀어 보세요.</p>
          </Blank>
        ) : (
          <>
            <h3 className="review-title">
              <span>다시 볼 단어</span>
              <span>{reviews.length}개</span>
            </h3>
            <dl className="pairs result">
              {reviews.map((item) => (
                <div key={item.id} className={isLong(item.word, item.meaning) ? 'is-long' : undefined}>
                  <dt>{item.word}</dt>
                  <dd>{item.meaning}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
    </>
  )
}

export default QuizResult
