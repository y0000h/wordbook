import { useState } from 'react'
import { CardActionArea } from '@mui/material'
import PageTop from '../PageTop.jsx'

const guides = [
  { name: '외웠어요', text: '외운 단어를 흐리게 하고, 맨 위에 외운 개수를 세어 줘요.' },
  { name: '추가', text: '단어와 뜻을 적으면 목록 맨 위에 새 줄이 생겨요.' },
  { name: '지우기', text: '다시 묻지 않고 바로 지워요.' },
  { name: '퀴즈', text: '내 단어에서 문제를 10개까지 뽑아요. 풀 때마다 순서가 바뀌어요.' },
  { name: '번역', text: '영어와 한국어 문장을 번역해서 단어장에 담아요.' },
  { name: '저장', text: '단어는 이 브라우저에만 남아요. 다른 기기에서는 보이지 않아요.' },
]

// 소개 쪽 (주소: /about)
function About() {
  // 스위치: 연습 줄의 뜻이 보이는지 기억한다
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <PageTop tab="소개 - 단어장" title="소개" guide="시트로 뜻을 가리고 외우는 단어장이에요. 아래 try를 눌러 보세요." />
      <div className="page page-about">
        <CardActionArea className="card try" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          <strong className="word">try</strong>
          {isOpen && <span className="meaning">해 보다</span>}
        </CardActionArea>
        <dl className="pairs">
          {guides.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}

export default About
