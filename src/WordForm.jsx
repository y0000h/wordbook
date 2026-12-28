import { useState } from 'react'
import { Button, TextField } from '@mui/material'

// 블록: 단어를 추가하는 입력 칸
// 스티커: onAdd(추가할 때 부를 함수)를 밖에서 받아 온다
function WordForm({ onAdd }) {
  const [word, setWord] = useState('')
  const [meaning, setMeaning] = useState('')
  // 스위치: 빈 칸인 채로 추가를 눌렀는지 기억한다
  const [showError, setShowError] = useState(false)

  // trim()은 앞뒤 띄어쓰기를 없앤다. 띄어쓰기만 적은 것도 빈 칸으로 본다
  const newWord = word.trim()
  const newMeaning = meaning.trim()
  const wordError = showError && newWord === ''
  const meaningError = showError && newMeaning === ''

  function handleSubmit(event) {
    event.preventDefault() // 화면이 새로고침되는 것을 막는다
    const boxes = event.currentTarget.elements

    if (newWord === '' || newMeaning === '') {
      setShowError(true)
      const emptyBox = newWord === '' ? boxes.word : boxes.meaning
      emptyBox.focus()
      return
    }

    onAdd(newWord, newMeaning)
    setWord('')
    setMeaning('')
    setShowError(false)
    boxes.word.focus()
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-word">
        <TextField
          className="field"
          name="word"
          value={word}
          onChange={(event) => setWord(event.target.value)}
          placeholder="새 단어"
          autoComplete="off"
          error={wordError}
          helperText={wordError && '단어를 적어 주세요.'}
          slotProps={{
            htmlInput: { 'aria-label': '새 단어', autoCapitalize: 'none' },
            formHelperText: { role: 'alert' },
          }}
        />
      </div>
      <div className="form-meaning">
        <TextField
          className="field"
          name="meaning"
          value={meaning}
          onChange={(event) => setMeaning(event.target.value)}
          placeholder="뜻"
          autoComplete="off"
          error={meaningError}
          helperText={meaningError && '뜻을 적어 주세요.'}
          slotProps={{ htmlInput: { 'aria-label': '뜻' }, formHelperText: { role: 'alert' } }}
        />
        <Button type="submit" className="button">추가</Button>
      </div>
    </form>
  )
}

export default WordForm
