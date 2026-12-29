import fs from 'node:fs'
import path from 'node:path'

// 내 컴퓨터에서 npm run dev로 켰을 때만 일하는 도우미
// 화면에서 추가한 단어를 받아 src/words.json 맨 위에 적는다. 인터넷에 올린 단어장에는 들어가지 않는다
export default function saveWords() {
  return {
    name: 'save-words',
    apply: 'serve',
    configureServer(server) {
      const file = path.join(server.config.root, 'src/words.json')

      server.middlewares.use('/save-words', (request, response) => {
        function answer(status, message) {
          response.statusCode = status
          response.end(message)
        }

        // 내 단어장이 보낸 것만 받는다. 다른 웹사이트가 몰래 단어를 적지 못하게 막는다
        const host = request.headers.host ?? ''
        const isMyPage =
          /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) && request.headers.origin === `http://${host}`
        const isJson = request.headers['content-type']?.startsWith('application/json')
        if (request.method !== 'POST' || !isMyPage || !isJson) return answer(403, 'no')

        let body = ''
        request.setEncoding('utf8')
        request.on('data', (piece) => (body += piece))
        request.on('end', () => {
          try {
            addToFile(file, JSON.parse(body))
            answer(200, 'ok')
          } catch (error) {
            server.config.logger.error(`words.json에 저장하지 못했어요: ${error.message}`)
            answer(500, 'failed')
          }
        })
      })
    },
  }
}

function addToFile(file, sentWords) {
  const words = JSON.parse(fs.readFileSync(file, 'utf8'))
  const newWords = []

  for (const { id, word, meaning } of sentWords) {
    if (!Number.isInteger(id) || typeof word !== 'string' || typeof meaning !== 'string') continue
    // 번호가 같거나 단어와 뜻이 모두 같으면 이미 있는 것이다
    const isSame = (item) => item.id === id || (item.word === word && item.meaning === meaning)
    if (![...newWords, ...words].some(isSame)) newWords.push({ id, word, meaning })
  }
  if (newWords.length === 0) return

  // 한 줄에 단어 하나씩 적는다
  const lines = [...newWords, ...words].map(
    ({ id, word, meaning }) =>
      `  { "id": ${id}, "word": ${JSON.stringify(word)}, "meaning": ${JSON.stringify(meaning)} }`,
  )
  fs.writeFileSync(file, `[\n${lines.join(',\n')}\n]\n`)
}
