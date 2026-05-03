import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const Agences = () => {
  const containerRef = useRef(null)
  const imageDivRef = useRef(null)
  const imageRef = useRef(null)
  const textRef = useRef(null)

  const imageArray = [
    "https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6", 
    "https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2",
    "https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7",
    "https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991",
    "https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847", 
    "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a",
    "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
  ]

  useGSAP(() => {
    // Animate header entry
    gsap.from(textRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: 'power4.out',
      delay: 0.5
    })

    // Image sequence scroll animation
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (elem) => {
          let imageIndex = Math.floor(elem.progress * imageArray.length)
          if (imageIndex >= imageArray.length) {
            imageIndex = imageArray.length - 1
          }
          if(imageRef.current) {
            imageRef.current.src = imageArray[imageIndex]
          }
        }
      }
    })

    // Parallax effect on the image container
    gsap.to(imageDivRef.current, {
      y: '50vh',
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    })
  }, [])

  return (
    <div ref={containerRef} className='min-h-[200vh] bg-black text-white relative pt-32'>
      <div className='max-w-7xl mx-auto px-6 lg:px-10 h-screen sticky top-0 flex flex-col justify-center'>
        
        {/* Animated Image Block */}
        <div 
          ref={imageDivRef} 
          className='absolute right-[10%] top-[20%] w-[300px] h-[400px] md:w-[400px] md:h-[500px] rounded-2xl overflow-hidden z-10 shadow-2xl'
        >
          <img 
            ref={imageRef} 
            className='h-full w-full object-cover transition-all duration-300' 
            src={imageArray[0]} 
            alt="Agency Team" 
          />
        </div>

        {/* Big Typography */}
        <div ref={textRef} className='relative z-20 pointer-events-none'>
          <h1 className='font-[font2] text-[12vw] leading-none uppercase mix-blend-difference text-[#D3FD50]'>
            L'Agence <br />
            Soixan7e <br />
            Douze
          </h1>
        </div>

        {/* Agency Intro Text */}
        <div className='relative z-20 mt-12 max-w-2xl text-xl md:text-3xl leading-relaxed text-gray-300'>
          <p>
            Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. 
            Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. 
            Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. 
            C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.
          </p>
        </div>
        
      </div>
    </div>
  )
}

export default Agences