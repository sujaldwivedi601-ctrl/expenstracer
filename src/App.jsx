import Side_Nave from "./component/Side-Nave"
import All_expens from "./component/All-expens"
import { useState, useEffect } from "react"

// screen size
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 650px)").matches)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 650px)")
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])
  return isMobile
}

const App = () => {
  const isMobile = useIsMobile()
  const [flg, setflg] = useState(false)

  function hide() {
    setflg(!flg)
  }

  return (
    <div className="flex relative">
      {(flg || isMobile) && <Side_Nave show={hide} />}
      <All_expens bit={flg} show={hide} />
    </div>
  )
}

export default App
