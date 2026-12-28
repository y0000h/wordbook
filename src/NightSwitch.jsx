import { FormControlLabel, Switch } from '@mui/material'
import { useColorScheme } from '@mui/material/styles'

// 블록: 낮/밤 스위치. 한 번도 누르지 않았으면 컴퓨터 설정을 따르고, 누르면 고른 쪽을 기억한다
function NightSwitch() {
  const { colorScheme, setMode } = useColorScheme()

  return (
    <FormControlLabel
      className="night"
      label="밤 모드"
      control={
        <Switch
          checked={colorScheme === 'dark'}
          onChange={(event) => setMode(event.target.checked ? 'dark' : 'light')}
        />
      }
    />
  )
}

export default NightSwitch
