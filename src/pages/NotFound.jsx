import { Link } from 'react-router-dom'
import { Button } from '@mui/material'
import Blank from '../Blank.jsx'
import PageTop from '../PageTop.jsx'

// 안내판에 없는 주소로 왔을 때
function NotFound() {
  return (
    <>
      <PageTop tab="없는 쪽 - 단어장" title="없는 쪽" guide="주소를 다시 확인해 주세요." />
      <div className="page">
        <Blank title="여기에는 아무것도 없어요">
          <Button className="button on-sheet" component={Link} to="/">목록으로 가기</Button>
        </Blank>
      </div>
    </>
  )
}

export default NotFound
