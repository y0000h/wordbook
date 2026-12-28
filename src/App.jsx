import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Menu from './Menu.jsx'
import WordList from './pages/WordList.jsx'
import Quiz from './pages/Quiz.jsx'
import Translate from './pages/Translate.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'
import useLocalStorage from './useLocalStorage.js'
import { firstWords } from './words.js'

function App() {
  // 단어 목록은 여기 하나만 둔다. 목록, 퀴즈, 번역 쪽이 같은 단어를 함께 쓴다
  const [words, setWords] = useLocalStorage('wordbook-words', firstWords)

  // 추가: 새 단어를 맨 앞에 놓은 새 목록을 만들고, 새 단어의 번호를 돌려준다
  // 목록 쪽의 추가와 번역 쪽의 담기가 함께 쓴다
  function addWord(word, meaning) {
    const id = Date.now()
    setWords((now) => [{ id, word, meaning, done: false }, ...now])
    return id
  }

  return (
    <BrowserRouter>
      <main>
        {/* 메뉴: 누르면 주소가 바뀐다 */}
        <Menu />

        {/* 층 안내판: 주소에 따라 다른 블록을 보여 준다 */}
        <Routes>
          <Route path="/" element={<WordList words={words} setWords={setWords} addWord={addWord} />} />
          <Route path="/quiz" element={<Quiz words={words} />} />
          <Route path="/translate" element={<Translate words={words} addWord={addWord} />} />
          <Route path="/about" element={<About />} />
          {/* *는 위에 없는 모든 주소 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
