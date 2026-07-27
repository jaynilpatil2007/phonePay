import { Route, Routes } from "react-router"
import Signin from "./pages/Signin"
import Signup from "./pages/Signup"
import Home from "./pages/Home"

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
    </Routes>
  )
}

export default App
