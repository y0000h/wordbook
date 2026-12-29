import { useEffect, useState } from 'react'

// 저장 부품(커스텀 훅): useState처럼 쓰지만, 값이 브라우저(localStorage)에도 남는다
// key: 저장할 때 붙이는 이름표, firstValue: 저장된 것이 없을 때 쓸 처음 값
// prepare: 꺼낸 값을 쓰기 전에 손질하는 함수 (없으면 그대로 쓴다)
function useLocalStorage(key, firstValue, prepare = (saved) => saved) {
  // 1. 처음 한 번: 저장된 값이 있으면 꺼내 온다
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return prepare(saved === null ? firstValue : JSON.parse(saved))
    } catch {
      return prepare(firstValue) // 저장된 값을 읽을 수 없으면 처음 값으로 시작한다
    }
  })

  // 2. 값이 바뀔 때마다: 글자로 바꿔서(JSON) 저장한다
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // 브라우저가 저장을 막아 두었어도 화면은 계속 쓸 수 있게 둔다
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
