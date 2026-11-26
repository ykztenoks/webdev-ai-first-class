import { Routes, Route } from "react-router-dom"
import Homepage from "./pages/Homepage"
import ListPage from "./pages/ListPage"
function App() {
  return (
    <>
      <h1>hello world</h1>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/list" element={<ListPage />} />
      </Routes>
    </>
  )
}

export default App
