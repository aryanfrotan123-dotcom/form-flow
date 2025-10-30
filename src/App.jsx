import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './pages/responsive.css'
// import './App.css'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Menu } from './components/Menu'
import { Help } from './pages/Help'
import { HtmlCode } from './pages/htmlCode'
import { Preview } from './pages/Preview'
import { Landing } from './pages/Landing'
import { Scroll } from './components/Scroll'

function App() {
  let [options, setOptions] = useState([])
  let [fields, setFields] = useState([])

  let location = useLocation()
  return (
    <>
    {/* {location.pathname !=="/" && <Header/>} */}
    {/* <Landing path='/'/> */}
    <Header/>
    <Scroll/>
    <Routes>
      <Route path='/' element={<Landing/>}/>
      <Route path='/home' element={<Home fields={fields} setFields={setFields} options={options} setOptions={setOptions}/>}/>
      <Route path='/preview' element={<Preview fields={fields} setFields={setFields} options={options} setOptions={setOptions}/>}/>
      <Route path='/htmlcode' element={<HtmlCode fields={fields} options={options}/>}/>
      <Route path='/help' element={<Help/>}/>
    </Routes>
    <Footer/>
    
    {/* {location.pathname !=="/" && <Footer/>} */}
    {location.pathname !=="/" && <Menu/>}
    {/* {location.pathname !=="/" && location.pathname !=="/register" && location.pathname !=="/login" && <End/>} */}
    {/* {location.pathname !=="/" && location.pathname !=="/register" && location.pathname !=="/login" && <Menu/>} */}
    </>
  )
}

export default App
