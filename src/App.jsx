import WordCard from './WordCard.jsx'

function App() {
  return (
    <main>
      <header className="top">
        <h1>단어장</h1>
        <p className="guide">뜻을 떠올린 다음, 단어를 눌러 확인하세요.</p>
      </header>
      <div className="words">
        <WordCard word="apple" meaning="사과" />
        <WordCard word="book" meaning="책" />
        <WordCard word="coffee" meaning="커피" />
        <WordCard word="water" meaning="물" />
        <WordCard word="school" meaning="학교" />
        <WordCard word="friend" meaning="친구" />
        <WordCard word="music" meaning="음악" />
        <WordCard word="weather" meaning="날씨" />
        <WordCard word="travel" meaning="여행" />
        <WordCard word="dream" meaning="꿈" />
      </div>
    </main>
  )
}

export default App
