import axios from 'axios'

const ADDRESS = 'https://api.mymemory.translated.net/get'
const WAIT_TIME = 10000 // 답을 기다리는 가장 긴 시간 (1000이 1초)

// 받은 글에 섞인 <g id="1"> 같은 표시를 없애고 띄어쓰기를 정리한다
function clean(text) {
  const page = new DOMParser().parseFromString(text ?? '', 'text/html')
  return page.body.textContent.replace(/\s+/g, ' ').trim()
}

// 받은 답에서 크게 보여 줄 번역 하나(main)와 참고 둘까지(others)를 고른다
// source는 원래 문장, text는 그 문장의 번역이다
function pickTranslations(data, sentence) {
  const matches = Array.isArray(data.matches) ? data.matches : []
  const bestText = data.responseData?.translatedText

  // 기계 번역(MT!)이 없으면 대표 번역을 크게 보여 준다
  const machine = matches.find((item) => item['created-by'] === 'MT!')
  const best = matches.find((item) => item.translation === bestText)
  const main = machine
    ? { source: clean(sentence), text: clean(machine.translation) }
    : { source: clean(best?.segment ?? sentence), text: clean(bestText) }
  if (main.text === '') return { problem: 'broken' }

  const others = []
  for (const item of matches) {
    const other = { source: clean(item.segment), text: clean(item.translation) }
    const isSame = [main, ...others].some((picked) => picked.text === other.text)
    const isUntranslated = other.text === other.source
    if (other.text !== '' && !isSame && !isUntranslated) others.push(other)
  }

  return { main, others: others.slice(0, 2) }
}

// 문장을 번역한다. direction은 'en|ko' 또는 'ko|en'
// 잘 되면 { main, others }, 안 되면 { problem }을 돌려준다
export async function translate(sentence, direction, signal) {
  try {
    const { data } = await axios.get(ADDRESS, {
      params: { q: sentence, langpair: direction },
      timeout: WAIT_TIME,
      signal,
    })

    // 이 서비스는 실패해도 겉으로는 성공(200)이라고 답해서, 답 안의 값을 한 번 더 확인한다
    const status = Number(data.responseStatus)
    if (data.quotaFinished || status === 429) return { problem: 'quota' }
    if (status !== 200) return { problem: 'broken' }
    return pickTranslations(data, sentence)
  } catch (error) {
    if (error.response?.status === 429) return { problem: 'quota' }
    if (error.response) return { problem: 'broken' }
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') return { problem: 'slow' }
    if (error.code === 'ERR_NETWORK') return { problem: 'offline' }
    return { problem: 'broken' }
  }
}
