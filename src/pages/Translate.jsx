import { useEffect, useRef, useState } from 'react'
import { Button, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material'
import PageTop from '../PageTop.jsx'
import { TranslateDone, TranslateEmpty, TranslateLoading, TranslateProblem } from '../TranslateResult.jsx'
import { translate } from '../translate.js'

const MAX_LENGTH = 200

// 번역 쪽 (주소: /translate)
// 스티커: words(단어 목록), addWord(단어를 추가하는 함수)를 App에서 받아 온다
function Translate({ words, addWord }) {
  // 스위치: 적은 문장, 번역 방향, 안내를 보여 줄지, 기다리는 중인지, 받은 답
  const [text, setText] = useState('')
  const [direction, setDirection] = useState('en|ko')
  const [showError, setShowError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [answer, setAnswer] = useState(null)

  const boxRef = useRef(null) // 문장 칸
  const requestRef = useRef(null) // 보내 놓고 기다리는 부탁

  const sentence = text.trim()
  const length = sentence.length
  const isTooLong = length > MAX_LENGTH

  let error = ''
  if (isTooLong) error = `${MAX_LENGTH}자까지 번역할 수 있어요. ${length - MAX_LENGTH}자를 줄여 주세요.`
  else if (showError && length === 0) error = '번역할 문장을 적어 주세요.'

  // 기다리는 중에 다른 쪽으로 가면 부탁을 취소한다
  useEffect(() => () => requestRef.current?.abort(), [])

  async function startTranslate() {
    if (isLoading) return // 빠르게 두 번 눌러도 한 번만 보낸다
    if (length === 0 || isTooLong) {
      setShowError(true)
      boxRef.current.focus()
      return
    }

    setShowError(false)
    setIsLoading(true)
    const request = new AbortController()
    requestRef.current = request

    const newAnswer = await translate(sentence, direction, request.signal)
    if (request.signal.aborted) return
    // 방향을 답과 함께 적어 둔다. 답이 나온 뒤에 방향을 바꿔도 담을 때 헷갈리지 않는다
    setAnswer({ ...newAnswer, direction })
    setIsLoading(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    startTranslate()
  }

  // 담기: 번역 방향과 상관없이 영어는 단어에, 한국어는 뜻에 넣는다
  function save(choice) {
    const isEnglishFirst = answer.direction === 'en|ko'
    const word = isEnglishFirst ? choice.source : choice.text
    const meaning = isEnglishFirst ? choice.text : choice.source

    if (words.some((item) => item.word === word && item.meaning === meaning)) return false
    addWord(word, meaning)
    return true
  }

  return (
    <>
      <PageTop tab="번역 - 단어장" title="번역" guide="문장을 번역하고, 마음에 들면 단어장에 담으세요." />
      <div className="page page-translate">
        <form className="translate-form" onSubmit={handleSubmit} noValidate>
          <ToggleButtonGroup
            className="directions"
            exclusive
            fullWidth
            aria-label="번역 방향"
            value={direction}
            onChange={(event, newDirection) => {
              if (newDirection !== null) setDirection(newDirection)
            }}
          >
            <ToggleButton value="en|ko">영어 → 한국어</ToggleButton>
            <ToggleButton value="ko|en">한국어 → 영어</ToggleButton>
          </ToggleButtonGroup>
          <TextField
            className="field sentence"
            multiline
            fullWidth
            minRows={4}
            maxRows={10}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={direction === 'en|ko' ? 'The weather is nice today.' : '오늘은 날씨가 좋아요.'}
            error={error !== ''}
            helperText={error}
            inputRef={boxRef}
            slotProps={{ htmlInput: { 'aria-label': '번역할 문장' }, formHelperText: { role: 'alert' } }}
          />
          <div className="translate-send">
            <span className={isTooLong ? 'length is-over' : 'length'}>{length} / {MAX_LENGTH}</span>
            <Button type="submit" className="button">번역</Button>
          </div>
          <p className="translate-note">적은 문장은 번역 서비스 MyMemory로 보내져요. 이름이나 전화번호 같은 개인정보는 적지 마세요.</p>
        </form>
        <section className="translate-result" aria-label="번역 결과" aria-live="polite" aria-busy={isLoading}>
          {isLoading && <TranslateLoading />}
          {!isLoading && answer === null && <TranslateEmpty />}
          {!isLoading && answer?.problem && <TranslateProblem problem={answer.problem} onRetry={startTranslate} />}
          {!isLoading && answer?.main && <TranslateDone main={answer.main} others={answer.others} onSave={save} />}
        </section>
      </div>
    </>
  )
}

export default Translate
