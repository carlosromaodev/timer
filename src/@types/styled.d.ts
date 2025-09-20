import 'styled-components'
import { defaultTheme } from '../styles/themes/default'

type typeTheme = typeof defaultTheme

declare module 'styled-components' {
  export interface DefaultTheme extends typeTheme {}
}