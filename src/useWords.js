import { useEffect } from 'react'
import { joinSameWords, mergeWords, readOldWords } from './mergeWords.js'
import useLocalStorage from './useLocalStorage.js'
import fileWords from './words.json'

// words.json을 직접 고칠 때: 새 단어에는 아직 쓴 적 없는 번호(id)를 준다
// 이미 쓴 번호는 바꾸거나 다시 쓰지 않는다. 들어온 사람의 외운 표시와 지운 표시가 번호로 저장되기 때문이다
if (import.meta.env.DEV && new Set(fileWords.map((item) => item.id)).size !== fileWords.length) {
  console.error('words.json에 번호(id)가 같은 단어가 있어요. 번호를 서로 다르게 고쳐 주세요.')
}

const NOTHING = { added: [], deleted: [], done: [] }

// 저장된 것을 쓰기 전에 손질한다
function prepare(saved) {
  let mine = saved
  if (mine === null) {
    // 새 방식으로 저장한 것이 없으면, 예전에 저장한 목록이 있는지 본다 (예전 것은 지우지 않고 둔다)
    try {
      mine = readOldWords(JSON.parse(localStorage.getItem('wordbook-words')))
    } catch {
      mine = null
    }
  }
  const isRight = ['added', 'deleted', 'done'].every((name) => Array.isArray(mine?.[name]))
  return isRight ? mine : NOTHING
}

// 내 컴퓨터의 서버(saveWords.js)에 부탁해서 words.json에 단어를 적는다
async function saveToFile(words) {
  try {
    const response = await fetch('/save-words', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(words),
    })
    if (!response.ok) throw new Error(response.status)
  } catch (error) {
    // 적지 못해도 단어는 브라우저에 남아 있어서, 다음에 열 때 다시 부탁한다
    console.error('words.json에 저장하지 못했어요.', error)
  }
}

// 단어 부품(커스텀 훅): 화면에 보일 단어 목록과, 목록을 바꾸는 함수 세 개를 돌려준다
function useWords() {
  const [saved, setSaved] = useLocalStorage('wordbook-mine', null, prepare)
  const mine = joinSameWords(fileWords, saved)

  // 내 컴퓨터에서 켰을 때만: 아직 words.json에 없는 단어를 파일에 적는다
  // 인터넷에 올린 단어장에서는 이 일을 하지 않아서, 추가한 단어가 그 사람 브라우저에만 남는다
  const notInFile = JSON.stringify(mine.added)
  useEffect(() => {
    if (import.meta.env.DEV && notInFile !== '[]') saveToFile(JSON.parse(notInFile))
  }, [notInFile])

  // 바꾸기 전에 words.json과 먼저 맞춘 다음 바꾼다
  function change(makeNext) {
    setSaved((now) => makeNext(joinSameWords(fileWords, now)))
  }

  // 추가: 새 단어를 맨 앞에 놓고, 새 단어의 번호를 돌려준다. 목록 쪽의 추가와 번역 쪽의 담기가 함께 쓴다
  function addWord(word, meaning) {
    const id = Date.now()
    change((now) => ({ ...now, added: [{ id, word, meaning }, ...now.added] }))
    return id
  }

  // 외웠어요: 외운 번호에 있으면 빼고, 없으면 넣는다
  function toggleDone(id) {
    change((now) => ({
      ...now,
      done: now.done.includes(id) ? now.done.filter((doneId) => doneId !== id) : [...now.done, id],
    }))
  }

  // 지우기: 내가 추가한 단어는 진짜로 빼고, words.json의 단어는 지운 번호에 적어 둔다
  function deleteWord(id) {
    change((now) => {
      const isMine = now.added.some((item) => item.id === id)
      return {
        added: now.added.filter((item) => item.id !== id),
        deleted: isMine ? now.deleted : [...now.deleted, id],
        done: now.done.filter((doneId) => doneId !== id),
      }
    })
  }

  return { words: mergeWords(fileWords, mine), addWord, toggleDone, deleteWord }
}

export default useWords
