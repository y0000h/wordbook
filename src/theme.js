import { createTheme } from '@mui/material/styles'

// MUI 블록 전체에 적용되는 기본 모양. 종이와 시트의 색은 index.css의 "색 모음"에서 정한다
export const theme = createTheme({
  // 낮/밤을 바꾸면 <html>에 data-mode="light" 또는 "dark"가 붙고, index.css가 그것을 보고 색을 바꾼다
  cssVariables: { colorSchemeSelector: '[data-mode="%s"]' },
  colorSchemes: {
    light: { palette: { primary: { main: '#1b2f8f' } } },
    dark: { palette: { primary: { main: '#dfe6ff' } } },
  },
  typography: {
    fontFamily: "'Hahmlet Variable', 'Batang', serif",
    button: { textTransform: 'none' }, // 영어 단추 글자를 모두 대문자로 바꾸지 않게 한다
  },
  shape: { borderRadius: 8 },
  motion: { reducedMotion: 'system' }, // 컴퓨터의 "움직임 줄이기" 설정을 따른다
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } }, // 누를 때 퍼지는 물결은 끈다
    MuiButton: { defaultProps: { variant: 'contained', disableElevation: true } },
    MuiCard: { defaultProps: { square: true, elevation: 0 } }, // 카드가 이어져 시트 한 장처럼 보이게 한다
  },
})
