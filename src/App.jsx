import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './components/Navbar'
import SignUp from './components/Sign-up'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import 'bootstrap-icons/font/bootstrap-icons.css';





function App() {
  const [number, setNumber] = useState(0)

  return (
    <>
      {/* <Navbar num={number} /> */}

      <Routes>
        <Route path="/*" element={<Dashboard/>}/>
       

        {/* < Dashboard/> */}
        {/* <Route path="/sign-up" element={<SignUp />} /> */}
        {/* <Route path="/counter" element={<Counter num={number} setNum={setNumber}  />} /> */}
      </Routes>
    </>
  )
}

export default App
