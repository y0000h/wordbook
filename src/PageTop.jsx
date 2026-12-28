// 블록: 쪽마다 메뉴 띠 바로 아래에 나오는 제목 줄
// 스티커: tab(브라우저 탭에 나올 이름), title(왼쪽 큰 글자), guide(오른쪽 안내)
function PageTop({ tab, title, guide }) {
  return (
    <div className="page-top">
      <title>{tab}</title>
      <h2 className="count"><span role="status">{title}</span></h2>
      <p className="guide">{guide}</p>
    </div>
  )
}

export default PageTop
