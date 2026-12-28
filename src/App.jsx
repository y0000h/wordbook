import { useState } from 'react'
import WordCard from './WordCard.jsx'
import WordForm from './WordForm.jsx'
import useLocalStorage from './useLocalStorage.js'
import { firstWords } from './words.js'

function App() {
  // 단어 목록: 저장 부품을 써서 새로고침해도 남는다
  const [words, setWords] = useLocalStorage('wordbook-words', firstWords)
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
    <main>
      <header className="top">
        <h1>단어장</h1>
        <div className="top-sheet">
          <p className="count" role="status">외운 단어 {doneCount} / {words.length}</p>
          <p className="guide">뜻을 떠올린 다음, 단어를 눌러 확인하세요.</p>
        </div>
      </header>
      <WordForm onAdd={addWord} />
      {words.length === 0 && <p className="empty">단어가 없어요. 위 칸에 첫 단어를 적어 보세요.</p>}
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
    </main>
  )
}

export default App
