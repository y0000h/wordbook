// 번역에서 담은 문장처럼 긴 글인지 알아본다. 길면 카드의 글자를 작게 한다
export function isLong(word, meaning) {
  return word.length > 20 || meaning.length > 20
}
