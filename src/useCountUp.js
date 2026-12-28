import { useEffect, useState } from 'react'

const COUNT_TIME = 400 // 다 올라가는 데 걸리는 시간 (1000이 1초)

// 컴퓨터에서 "움직임 줄이기"를 켰는지 알아본다
function wantsLessMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// 숫자 부품(커스텀 훅): 0에서 goal까지 차르륵 올라가는 숫자를 돌려준다
function useCountUp(goal) {
  // 움직임 줄이기를 켠 사람에게는 처음부터 마지막 숫자를 보여 준다
  const [number, setNumber] = useState(() => (wantsLessMotion() ? goal : 0))

  useEffect(() => {
    if (wantsLessMotion()) return

    let startTime = null
    let frame = requestAnimationFrame(tick)

    // requestAnimationFrame: 화면을 새로 그릴 때마다 tick을 한 번씩 부른다
    function tick(now) {
      if (startTime === null) startTime = now
      const progress = Math.min((now - startTime) / COUNT_TIME, 1) // 0(시작)에서 1(끝)까지
      setNumber(Math.round(goal * progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    return () => cancelAnimationFrame(frame) // 중간에 다른 쪽으로 가면 멈춘다
  }, [goal])

  return number
}

export default useCountUp
