import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Contact = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from('.contact-title span', {
      y: 150,
      opacity: 0,
      stagger: 0.1,
      duration: 1.2,
      ease: 'power4.out',
      delay: 0.2
    })
    .from('.contact-form-element', {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out'
    }, "-=0.5")
    .from('.contact-info', {
      x: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    }, "-=0.8");
  }, []);

  return (
    <div ref={containerRef} className='min-h-screen bg-black text-white pt-40 px-10 pb-20 relative overflow-hidden'>
      <div className='max-w-7xl mx-auto flex flex-col md:flex-row gap-20'>
        {/* Left Side: Title and Form */}
        <div className='flex-1'>
          <h1 className='font-[font2] text-[8vw] md:text-[6vw] uppercase leading-[0.9] mb-12 contact-title overflow-hidden'>
            <span className='block inline-block'>Let's</span><br/>
            <span className='block inline-block text-[#D3FD50]'>Talk</span>
          </h1>

          <form className='flex flex-col gap-8 max-w-xl'>
            <div className='contact-form-element flex flex-col'>
              <label className='uppercase text-sm mb-2 text-gray-400'>Name</label>
              <input 
                type="text" 
                className='bg-transparent border-b border-gray-600 pb-2 text-xl focus:outline-none focus:border-[#D3FD50] transition-colors duration-300' 
                placeholder='John Doe'
              />
            </div>
            <div className='contact-form-element flex flex-col'>
              <label className='uppercase text-sm mb-2 text-gray-400'>Email</label>
              <input 
                type="email" 
                className='bg-transparent border-b border-gray-600 pb-2 text-xl focus:outline-none focus:border-[#D3FD50] transition-colors duration-300' 
                placeholder='john@example.com'
              />
            </div>
            <div className='contact-form-element flex flex-col'>
              <label className='uppercase text-sm mb-2 text-gray-400'>Message</label>
              <textarea 
                className='bg-transparent border-b border-gray-600 pb-2 text-xl focus:outline-none focus:border-[#D3FD50] transition-colors duration-300 resize-none h-32' 
                placeholder='How can we help you?'
              ></textarea>
            </div>
            <button 
              type="button" 
              className='contact-form-element mt-4 px-8 py-4 bg-[#D3FD50] text-black font-bold uppercase rounded-full w-max hover:bg-white hover:scale-105 transition-all duration-300'
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side: Information */}
        <div className='flex-1 md:mt-24 contact-info'>
          <div className='bg-zinc-900 p-12 rounded-3xl'>
            <h3 className='font-[font2] text-3xl uppercase mb-8 border-b border-zinc-700 pb-4'>Our Office</h3>
            <p className='text-xl text-gray-300 mb-2'>123 Creative Street</p>
            <p className='text-xl text-gray-300 mb-8'>Montreal, QC H2Y 1Z6</p>

            <h3 className='font-[font2] text-3xl uppercase mb-8 border-b border-zinc-700 pb-4 mt-12'>Contact</h3>
            <p className='text-xl text-[#D3FD50] mb-2 hover:underline cursor-pointer'>hello@soixantedouze.ca</p>
            <p className='text-xl text-gray-300 cursor-pointer hover:text-white'>+1 (514) 555-0198</p>
            
            <div className='mt-16 flex gap-6'>
              <div className='w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] transition-colors'>IG</div>
              <div className='w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] transition-colors'>LI</div>
              <div className='w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center cursor-pointer hover:border-[#D3FD50] hover:text-[#D3FD50] transition-colors'>TW</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
