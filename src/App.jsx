import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Write from "./components/Write.jsx"
import Read from "./components/Read.jsx"
import LoginPage from "./components/auth/loginpage.jsx"
function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/write" element = { <Write/> }/>
          <Route path="/read" element = { <Read/> }/>
          <Route path="/LoginPage" element = { <LoginPage/> }/>
        </Routes>
      </Router>
    </>
  )
}

export default App
