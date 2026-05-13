import { useState } from "react"
import Home from "./pages/Home"
import Sidebar from "./components/Sidebar"

function App() {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <Sidebar open={menuOpen} setOpen={setMenuOpen} />
      <Home setMenuOpen={setMenuOpen} />
    </>
  )
}

export default App