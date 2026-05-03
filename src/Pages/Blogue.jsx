import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const articles = [
  {
    id: 1,
    date: 'Oct 24, 2023',
    title: 'How to build brands that matter in the digital age.',
    image: 'https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022',
    category: 'Strategy'
  },
  {
    id: 2,
    date: 'Sep 12, 2023',
    title: 'The role of motion in modern web experiences.',
    image: 'https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail.jpg?w=1280&h=960&s=650a04dfc31ad85bfc64c0ddccc83f1e',
    category: 'Design'
  },
  {
    id: 3,
    date: 'Aug 05, 2023',
    title: 'Why your brand identity is more than just a logo.',
    image: 'https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022',
    category: 'Branding'
  }
];

const Blogue = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from('.blog-header', {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.2
    });

    gsap.from('.blog-card', {
      y: 100,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
      delay: 0.5
    });
  }, []);

  return (
    <div ref={containerRef} className='min-h-screen bg-black text-white pt-32 pb-20 px-6 lg:px-10'>
      <div className='max-w-7xl mx-auto'>
        
        <div className='blog-header mb-20 text-center'>
          <h1 className='font-[font2] text-[10vw] md:text-[8vw] uppercase leading-none mb-6'>
            The <span className='text-[#D3FD50]'>Blog</span>
          </h1>
          <p className='text-xl text-gray-400 max-w-2xl mx-auto'>
            Insights, thoughts, and opinions on design, strategy, and the creative industry.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
          {articles.map((article) => (
            <div key={article.id} className='blog-card group cursor-pointer'>
              <div className='overflow-hidden rounded-2xl mb-6 relative'>
                {/* Hover overlay */}
                <div className='absolute inset-0 bg-[#D3FD50] opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10'></div>
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className='w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]'
                />
              </div>
              
              <div className='flex justify-between items-center mb-4 text-sm font-bold uppercase tracking-wider text-[#D3FD50]'>
                <span>{article.category}</span>
                <span className='text-gray-500'>{article.date}</span>
              </div>
              
              <h2 className='font-[font1] text-3xl leading-tight group-hover:text-[#D3FD50] transition-colors duration-300'>
                {article.title}
              </h2>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Blogue;
