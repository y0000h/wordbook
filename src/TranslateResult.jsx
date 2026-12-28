import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, AlertTitle, Button, FormControlLabel, Radio, RadioGroup, Skeleton } from '@mui/material'

// 번역하지 못한 까닭마다, 무슨 일인지(title)와 무엇을 하면 되는지(text)
const problems = {
  quota: {
    title: '오늘 쓸 수 있는 무료 번역을 다 썼어요',
    text: '내일 다시 번역해 주세요. 뜻을 알고 있다면 목록에서 직접 추가할 수 있어요.',
  },
  offline: {
    title: '번역 서비스에 연결하지 못했어요',
    text: '인터넷 연결을 확인한 다음 다시 시도해 주세요.',
  },
  slow: {
    title: '답이 오지 않아서 멈췄어요',
    text: '문장을 짧게 나누거나, 잠시 뒤에 다시 시도해 주세요.',
  },
  broken: {
    title: '이 문장은 번역하지 못했어요',
    text: '문장과 번역 방향을 확인한 다음 다시 시도해 주세요.',
  },
}

// 얼굴 1. 비었을 때
export function TranslateEmpty() {
  return (
    <div className="translate-guide">
      <p>번역이 여기에 나와요.</p>
      <p>문장을 적고 번역을 눌러 보세요.</p>
    </div>
  )
}

// 얼굴 2. 기다릴 때: 글이 나올 자리에 빛이 지나간다
export function TranslateLoading() {
  return (
    <div className="translate-loading">
      <p>번역하는 중이에요.</p>
      <Skeleton animation="wave" width="90%" height={56} />
      <Skeleton animation="wave" width="60%" height={56} />
      <Skeleton animation="wave" width="40%" height={28} />
    </div>
  )
}

// 얼굴 3. 실패했을 때
// 스티커: problem(까닭), onRetry(다시 시도를 누르면 부를 함수)
export function TranslateProblem({ problem, onRetry }) {
  const { title, text } = problems[problem]
  return (
    <Alert severity="warning" className="translate-problem">
      <AlertTitle>{title}</AlertTitle>
      <p>{text}</p>
      {problem === 'quota' ? (
        <Button className="button" component={Link} to="/">목록으로 가기</Button>
      ) : (
        <Button className="button" onClick={onRetry}>다시 시도</Button>
      )}
    </Alert>
  )
}

// 번역이 나왔을 때
// 스티커: main(크게 보여 줄 번역), others(참고), onSave(담기를 누르면 부를 함수. 새로 담았으면 true를 돌려준다)
export function TranslateDone({ main, others, onSave }) {
  const choices = [main, ...others]
  // 스위치: 몇 번째 번역을 골랐는지, 담은 뒤에 보여 줄 말
  const [picked, setPicked] = useState(0)
  const [message, setMessage] = useState('')

  function pick(event) {
    setPicked(Number(event.target.value))
    setMessage('')
  }

  function save() {
    const isAdded = onSave(choices[picked])
    setMessage(isAdded ? '단어장에 담았어요.' : '이미 단어장에 있어요.')
  }

  return (
    <div className="translate-done">
      <RadioGroup aria-label="단어장에 담을 번역" value={picked} onChange={pick}>
        <FormControlLabel
          className={main.text.length > 60 ? 'choice choice-main is-long' : 'choice choice-main'}
          value={0}
          control={<Radio />}
          label={main.text}
        />
        {others.length > 0 && (
          <div className="translate-others">
            <h3>참고</h3>
            <p>비슷한 문장의 번역이에요. 고르면 아래에 적힌 문장과 함께 담겨요.</p>
            {others.map((item, index) => (
              <FormControlLabel
                key={item.text}
                className="choice"
                value={index + 1}
                control={<Radio />}
                label={
                  <>
                    {item.text}
                    <span className="choice-source">{item.source}</span>
                  </>
                }
              />
            ))}
          </div>
        )}
      </RadioGroup>
      <Button className="button on-sheet" onClick={save}>단어장에 담기</Button>
      {message !== '' && (
        <p className="translate-message">
          {message} <Link to="/">목록 보기</Link>
        </p>
      )}
    </div>
  )
}
