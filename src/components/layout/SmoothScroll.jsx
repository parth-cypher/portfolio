import { useLenis } from '../../hooks/useLenis'

function SmoothScroll({ children }) {
  useLenis()

  return children
}

export default SmoothScroll
