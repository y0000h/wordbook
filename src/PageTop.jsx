// 블록: 쪽마다 맨 위 오른쪽 시트에 나오는 글 두 줄
// 스티커: tab(브라우저 탭에 나올 이름), title(큰 글자), guide(작은 안내)
function PageTop({ tab, title, guide }) {
  return (
    <div className="top-sheet">
      <title>{tab}</title>
      <h2 className="count"><span role="status">{title}</span></h2>
      <p className="guide">{guide}</p>
    </div>
  )
}

export default PageTop
