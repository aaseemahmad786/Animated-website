 import React from 'react'
 import { Route,Routes } from 'react-router-dom'
 import Home from './Pages/Home'
 import Agences from './Pages/Agences'
 import Projects from './Pages/Projects'
 import Contact from './Pages/Contact'
 import Blogue from './Pages/Blogue'
 import Navbar from './Component/Navigation/Navbar'
import Fullscreennav from './Component/Navigation/Fullscreennav'
 
 const App = () => {
 
    
   return (
  <div className='text-white'>
     <Navbar/>
     <Fullscreennav/>
  
    
      
    <Routes>
     <Route path='/' element={<Home />}/>
     <Route path='/Agences' element={<Agences />}/>
     <Route path='/Projects' element={<Projects />}/>
     <Route path='/Contact' element={<Contact />}/>
     <Route path='/Blogue' element={<Blogue />}/>
    </Routes>
  </div>
   )
 }
 
 export default App