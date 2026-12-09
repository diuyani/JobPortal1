
import './App.css'
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Main from './components/Main/Main';
function App() {

  

  return (
    <>
    <Header/>
      <Router>
        <Routes>
          <Route exact path='/' element={<Main/>}/>
        </Routes>
      </Router>
    <Footer/>
    </>
  )
}

export default App
