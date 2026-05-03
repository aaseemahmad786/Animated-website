import React, { useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const projectsList = [
  {
    id: 1,
    title: 'WIDESCAPE',
    category: 'Brand Identity / Web Design',
    image: 'https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail.jpg?w=1280&h=960&s=650a04dfc31ad85bfc64c0ddccc83f1e',
  },
  {
    id: 2,
    title: 'OKA',
    category: 'Campaign / Digital',
    image: 'https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022',
  },
  {
    id: 3,
    title: 'BRP',
    category: 'Content / Strategy',
    image: 'https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022',
  },
  {
    id: 4,
    title: 'LAURA SECORD',
    category: 'Packaging / Identity',
    image: 'https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail.jpg?w=1280&h=960&s=650a04dfc31ad85bfc64c0ddccc83f1e',
  }
];

const Projects = () => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);

  useGSAP(() => {
    // Reveal animation
    gsap.from('.project-item', {
      y: 100,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
      delay: 0.2
    });

    const cursor = cursorRef.current;
    
    // Custom cursor move
    const onMouseMove = (e) => {
      gsap.to(cursor, {
        x: e.clientX - 100,
        y: e.clientY - 100,
        duration: 0.2,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const handleMouseEnter = (image) => {
    const cursor = cursorRef.current;
    cursor.style.backgroundImage = `url(${image})`;
    gsap.to(cursor, {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    const cursor = cursorRef.current;
    gsap.to(cursor, {
      scale: 0,
      opacity: 0,
      duration: 0.3,
      ease: 'power3.out'
    });
  };

  return (
    <div ref={containerRef} className='min-h-screen bg-black text-white pt-32 pb-20 relative px-10'>
      {/* Custom Cursor Image */}
      <div 
        ref={cursorRef} 
        className='fixed top-0 left-0 w-[200px] h-[200px] rounded-full pointer-events-none z-50 bg-cover bg-center bg-no-repeat opacity-0 scale-0 origin-center mix-blend-difference'
      ></div>

      <h1 className='font-[font2] text-[8vw] uppercase leading-none mb-20 text-center tracking-tighter'>
        Our Projects
      </h1>

      <div className='flex flex-col border-t border-gray-700'>
        {projectsList.map((project) => (
          <div 
            key={project.id}
            className='project-item group relative border-b border-gray-700 py-10 flex justify-between items-center cursor-pointer overflow-hidden'
            onMouseEnter={() => handleMouseEnter(project.image)}
            onMouseLeave={handleMouseLeave}
          >
            {/* Background Hover Effect */}
            <div className='absolute inset-0 bg-[#D3FD50] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] z-0'></div>

            <h2 className='font-[font1] text-6xl md:text-8xl relative z-10 group-hover:text-black transition-colors duration-500'>
              {project.title}
            </h2>
            <span className='font-sans text-sm md:text-lg relative z-10 group-hover:text-black transition-colors duration-500'>
              {project.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;