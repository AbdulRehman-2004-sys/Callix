import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { APP_CONFIG } from '../../utils/constants'
import { FaComments, FaShieldAlt, FaUsers, FaVideo } from 'react-icons/fa'
import FeaturesGrid from '../FeaturesGrid'

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  FaVideo: FaVideo,
  FaComments: FaComments,
  FaShieldAlt: FaShieldAlt,
  FaUsers: FaUsers
}

const FeatureSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feature-heading", {
        scrollTrigger: {
          trigger: ".feature-heading",
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className='py-24 px-4 sm:px-6 lg:px-8 bg-darkBg relative overflow-hidden h-screen'>
      {/* Decorative elements */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className='relative z-10'>
        <div className='text-center feature-heading'>
          <h2 className='text-4xl font-bold text-white mb-4 tracking-tight drop-shadow-md'>
            {APP_CONFIG.HOME_CONTENT.FEATURES.HEADING}
          </h2>
          <p className='text-xl text-slate-400 max-w-2xl mx-auto'>
            {APP_CONFIG.HOME_CONTENT.FEATURES.DESCRIPTION}
          </p>
        </div>
        <div>
          <FeaturesGrid />
        </div>
      </div>

    </section>
  )
}

export default FeatureSection