import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useAuth } from '../../context/AuthContext'
import { APP_CONFIG, ROUTES } from '../../utils/constants';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const {isAuthenticated} = useAuth();
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-content", {
        scrollTrigger: {
          trigger: ".cta-content",
          start: "top 85%",
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.5)"
      });
    }, ctaRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ctaRef} className='py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-darkBg'>
         {/* Decorative blobs for glassmorphism reflection */}
         <div className='absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none transform -translate-y-1/2 -translate-x-1/2'></div>
         <div className='absolute top-1/2 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none transform -translate-y-1/2 translate-x-1/2'></div>
         <div className='absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none transform -translate-y-1/2 -translate-x-1/2'></div>

         <div className='max-w-4xl mx-auto text-center relative z-10 cta-content bg-cardBg/70 border border-gray-700/50 p-12 md:p-16 rounded-[2.5rem] shadow-[0_0_60px_rgba(139,92,246,0.15)] backdrop-blur-2xl'>
          <h2 className='text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-md tracking-tight'>
            {APP_CONFIG.HOME_CONTENT.CTA.HEADING}
          </h2>

          <p className='text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto'>
            {APP_CONFIG.HOME_CONTENT.CTA.DESCRIPTION.replace('{APP_NAME}', APP_CONFIG.APP_NAME)}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <Link to={ROUTES.DASHBOARD} 
               className='inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary font-semibold text-lg transition-all transform hover:-translate-y-1'
              >
                {APP_CONFIG.HOME_CONTENT.CTA.BUTTON_AUTHENTICATED}
                <FaArrowRight className='ml-3'/>
              </Link>
            ): (
               <Link to={ROUTES.REGISTER} 
               className='inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary font-semibold text-lg transition-all transform hover:-translate-y-1'
              >
                {APP_CONFIG.HOME_CONTENT.CTA.BUTTON_GUEST}
                <FaArrowRight className='ml-3'/>
              </Link>
            )}
          </div>

         </div>
    </section>
  )
}

export default CTASection