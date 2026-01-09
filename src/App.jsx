import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Write from "./components/Write.jsx"
import Read from "./components/Read.jsx"
function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/write" element = { <Write/> }/>
          <Route path="/read" element = { <Read/> }/>
        </Routes>
      </Router>
    </>
  )
}

export default App
