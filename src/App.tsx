
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Profile from './views/Ex1'
import UserList from './views/Ex2'
import Counter from './views/Ex3'
import RandomNumber from './views/Ex4'
import ChangeState from './views/Ex5'
import ThemeToggle from './views/Ex6'
import Register from './views/Ex7/Register'
import Login from './views/Ex7/Login'
import { useSelector } from 'react-redux'

function App() {
  const loginState = useSelector((state: any) => state.login);
  console.log("Thông tin đăng nhập:", loginState);
  return (
    <>
        <Profile/>
        <UserList/>
        <Counter/>
        <RandomNumber/>
        <ChangeState/>
        <ThemeToggle/>
        <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
