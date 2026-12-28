// 블록: 보여 줄 것이 없을 때 쪽을 채우는 화면
// 스티커: title(왼쪽 큰 글자), children(이 블록의 여는 표시와 닫는 표시 사이에 적은 것. 오른쪽 시트에 나온다)
function Blank({ title, children }) {
  return (
    <div className="blank">
      <p className="blank-title">{title}</p>
      <div className="blank-sheet">{children}</div>
    </div>
  )
}

export default Blank
