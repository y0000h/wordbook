import { useState } from 'react'
import Blank from '../Blank.jsx'
import PageTop from '../PageTop.jsx'
import WordCard from '../WordCard.jsx'
import WordForm from '../WordForm.jsx'

// 목록 쪽 (주소: /)
// 스티커: words(단어 목록), setWords(목록을 바꾸는 함수)를 App에서 받아 온다
function WordList({ words, setWords }) {
  // 방금 추가한 카드의 번호: 그 카드에만 나타나는 효과를 준다
  const [newId, setNewId] = useState(null)

  const doneCount = words.filter((item) => item.done).length

  // 추가: 새 단어를 맨 앞에 놓은 새 목록을 만든다
  function addWord(word, meaning) {
    const id = Date.now()
    setWords((now) => [{ id, word, meaning, done: false }, ...now])
    setNewId(id)
  }

  // 외웠어요: 번호가 같은 단어만 외운 표시를 뒤집는다
  function toggleDone(id) {
    setWords((now) => now.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))
  }

  // 지우기: 번호가 다른 단어만 남긴다
  function deleteWord(id) {
    setWords((now) => now.filter((item) => item.id !== id))
  }

  return (
    <>
      <PageTop
        tab="단어장"
        title={`외운 단어 ${doneCount}\u00a0/\u00a0${words.length}`} // \u00a0은 줄이 바뀌지 않는 띄어쓰기
        guide="뜻을 떠올린 다음, 단어를 눌러 확인하세요."
      />
      <div className="page">
        <WordForm onAdd={addWord} />
        {words.length === 0 && (
          <Blank title="단어가 없어요">
            <p>위 칸에 첫 단어와 뜻을 적어 보세요.</p>
          </Blank>
        )}
        <ul className="words">
          {/* map: 목록의 단어 하나마다 카드 한 장을 찍어 낸다 */}
          {words.map((item) => (
            <WordCard
              key={item.id}
              word={item.word}
              meaning={item.meaning}
              done={item.done}
              isNew={item.id === newId}
              onToggleDone={() => toggleDone(item.id)}
              onDelete={() => deleteWord(item.id)}
            />
          ))}
        </ul>
      </div>
    </>
  )
}

export default WordList
