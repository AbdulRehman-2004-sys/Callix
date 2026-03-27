import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { APP_CONFIG } from '../../utils/constants'
import { FaCheckCircle, FaVideo } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const BenefitsSection = () => {
  const sectionRef = useRef(null);
  const benefits = APP_CONFIG.BENEFITS;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".benefit-content", {
        scrollTrigger: {
          trigger: ".benefit-content",
          start: "top 80%",
        },
        x: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      gsap.from(".benefit-item", {
        scrollTrigger: {
          trigger: ".benefit-list",
          start: "top 80%",
        },
        x: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out"
      });

      gsap.from(".benefit-image", {
        scrollTrigger: {
          trigger: ".benefit-image",
          start: "top 80%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className='py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-darkBg to-[#0f1523] relative border-t border-gray-800/30 overflow-hidden'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>

          <div className='relative benefit-image'>
            <div className='bg-gradient-to-br from-primary to-secondary rounded-3xl p-1 shadow-[0_0_50px_rgba(139,92,246,0.2)]'>
              <div className='aspect-video bg-darkBg/90 rounded-[22px] backdrop-blur-xl flex items-center justify-center border border-white/10 overflow-hidden'>
                 <img src="/img.png" alt="" />
              </div>
            </div>
            <div className='absolute -top-10 -right-10 w-32 h-32 bg-primary rounded-full opacity-20 blur-3xl'></div>
            <div className='absolute -bottom-10 -left-10 w-32 h-32 bg-accent rounded-full opacity-20 blur-3xl'></div>
          </div>

          <div className='benefit-content'>
            <h2 className='text-4xl md:text-5xl font-bold text-white mb-6 leading-tight'>
              {APP_CONFIG.HOME_CONTENT.BENEFITS.HEADING.replace('{APP_NAME}', APP_CONFIG.APP_NAME)}
            </h2>
            <p className='text-xl text-slate-400 mb-10 leading-relaxed'>
              {APP_CONFIG.HOME_CONTENT.BENEFITS.DESCRIPTION}
            </p>
            <ul className='space-y-6 benefit-list'>
              {benefits.map((benefit,index) => (
                <li key={index} className='flex items-start benefit-item group'>
                  <div className='p-1 bg-secondary/10 rounded-full mr-4 mt-1 transition-colors group-hover:bg-secondary/20'>
                    <FaCheckCircle className='w-5 h-5 text-secondary flex-shrink-0 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]'/>
                  </div>
                  <span className='text-lg text-slate-200 group-hover:text-white transition-colors'>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  )
}

export default BenefitsSection