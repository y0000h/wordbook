import { Link } from 'react-router-dom'
import PageTop from '../PageTop.jsx'

// 안내판에 없는 주소로 왔을 때
function NotFound() {
  return (
    <>
      <PageTop tab="없는 쪽 - 단어장" title="없는 쪽이에요" guide="주소를 다시 확인해 주세요." />
      <div className="page">
        <p className="empty"><Link to="/">목록으로 가기</Link></p>
      </div>
    </>
  )
}

export default NotFound
