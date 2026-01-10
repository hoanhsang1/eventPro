import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Write from "./components/Write.jsx"
import Read from "./components/Read.jsx"
import LoginPage from "./components/auth/loginpage.jsx"
import UpdateRead from "./components/UpdateRead.jsx"
function App() {

  return (
    <>
      {/* Bọc toàn bộ app để bật chức năng điều hướng (routing) bằng URL. */}
      <Router> 
        {/* Chứa danh sách các route, React Router sẽ chọn đúng 1 route khớp với URL hiện tại để */}
        <Routes>
          {/* Khai báo đường dẫn và component sẽ hiển thị khi truy cập đường dẫn đó. */}
          <Route path="/write" element = { <Write/> }/>
          <Route path="/read" element = { <Read/> }/>
          <Route path="/LoginPage" element = { <LoginPage/> }/>
          <Route path="/UpdateRead" element = { <UpdateRead/> }/>
        </Routes>
      </Router>
    </>
  )
}

export default App
