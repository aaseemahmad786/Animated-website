import React from 'react'
import Video from '../Component/Home/video'
import Home_top from '../Component/Home/Home_top'
import HomeHero from '../Component/Home/HomeHero'

const Home = () => {
  return (
    <div>
      <div className='h-screen w-screen fixed'>
      <Video/>
      </div>
      <div className='h-screen w-screen relative flex flex-col justify-between'>
       <HomeHero/>
        <Home_top/>
           

      </div>
      
    </div>
    
     
  )
}

export default Home 