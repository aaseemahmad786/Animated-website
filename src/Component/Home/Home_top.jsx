 import React from 'react'
 import { Link } from 'react-router-dom'
 
 const Home_top = () => {
   return (
     <div className='font-[font2] flex items-center justify-center gap-2'>
       <Link className='text-[6vw] uppercase border-5 border-white rounded-full hover:border-[#D3FD50] hover:text-[#D3FD50] px-6' to='/projects'   >Projects</Link>
       <Link className='text-[6vw] uppercase border-5 border-white rounded-full px-6 hover:border-[#D3FD50] hover:text-[#D3FD50]' to='/agences'>Agences</Link>


     </div>
   )
 }
 
 export default Home_top