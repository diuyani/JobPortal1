
import './App.css'
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Main from './components/Main/Main';
import Login from './components/Login/Login';
import Register from './components/Login/Register';
import MyJobs from './components/MyJobs/MyJobs';
function App() {

  return (
    <>
    <Header/>
        <Routes>
          <Route exact path='/' element={<Main/>}/>
          <Route exact path='/login' element={<Login/>}/>
          <Route exact path='/register' element={<Register/>}/>
          <Route exact path='/myjobs' element={<MyJobs/>}/>
        </Routes>
    <Footer/>
    </>
  )
}

export default App
