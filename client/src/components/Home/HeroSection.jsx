import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useAuth } from "../../context/AuthContext";
import { FaArrowRight, FaCheckCircle, FaRocket } from "react-icons/fa";
import { APP_CONFIG, ROUTES } from "../../utils/constants";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  const heroRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-elem", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });
      gsap.from(".hero-video", {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out"
      });
      gsap.from(".blob", {
        scale: 0.8,
        opacity: 0,
        duration: 2,
        stagger: 0.3,
        ease: "power2.out"
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative px-4 pt-14 sm:px-6 lg:px-8 overflow-hidden h-screen flex items-center bg-darkBg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob absolute top-20 right-10 w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-blob"></div>
        <div className="blob absolute bottom-10 left-10 w-96 h-96 bg-secondary rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob animation-delay-2000"></div>
        <div className="blob absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left ml-8">
            {/* <div className="hero-elem inline-flex items-center px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-white text-sm font-medium mb-8 backdrop-blur-sm">
              <FaRocket className="w-4 h-4 mr-2 text-primary" />
              {APP_CONFIG.HOME_CONTENT.HERO.BADGE_TEXT}
            </div> */}

            <h1 className="hero-elem text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              {APP_CONFIG.HOME_CONTENT.HERO.HEADING}
              <span className="block mt-2 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(139,92,246,0.3)] pb-2">
                {APP_CONFIG.HOME_CONTENT.HERO.HEADING_HIGHLIGHT}
              </span>
            </h1>

            <p className="hero-elem text-xl lg:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {APP_CONFIG.HOME_CONTENT.HERO.SUBHEADING}
            </p>

            <div className="hero-elem flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center">
              {isAuthenticated ? (
                <Link
                  to={ROUTES.DASHBOARD}
                  className="group px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary font-semibold text-lg transition-all transform hover:-translate-y-1 flex items-center"
                >
                  {APP_CONFIG.HOME_CONTENT.HERO.CTA_AUTHENTICATED}
                  <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1"/>
                </Link>
              ) : (
                <>
                  <Link
                    to={ROUTES.REGISTER}
                    className="group px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary font-semibold text-lg transition-all transform hover:-translate-y-1 flex items-center"
                  >
                    {APP_CONFIG.HOME_CONTENT.HERO.CTA_PRIMARY}
                    <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1"/>
                  </Link>

                </>
              )}
            </div>

            <div className="hero-elem mt-12 lg:mt-8 flex flex-wrap justify-center lg:justify-start items-center gap-6 text-slate-400 font-medium">
              {APP_CONFIG.TRUST_INDICATORS.map((indicator,index) => (
                  <div key={index} className="flex items-center bg-darkBg/50 px-3 py-1.5 rounded-full border border-gray-800/60 backdrop-blur-sm">
                      <FaCheckCircle className="w-4 h-4 text-secondary mr-2"/>
                      <span className="text-sm">{indicator}</span>
                  </div>
              ))}
            </div>
          </div>

          {/* Right Column - Video Mobile Frame */}
          <div className="hero-video flex justify-center lg:justify-end items-center relative z-20">
            <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[500px] w-[280px] shadow-[0_0_50px_rgba(139,92,246,0.3)] transform transition-transform hover:scale-[1.02]">
              <div className="w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute z-10"></div>
              <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg"></div>
              <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg"></div>
              <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg"></div>
              <div className="rounded-[2rem] overflow-hidden w-[253px] h-[470px] bg-darkBg relative">
                  <video 
                    className="w-full h-full object-cover" 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                  >
                      <source src="/video2.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                  </video>
                  {/* Subtle overlay on video for better blending */}
                  <div className="absolute inset-0 bg-primary/10 pointer-events-none mix-blend-overlay"></div>
              </div>
            </div>
            
            {/* Decorative elements behind the phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[550px] border border-primary/20 rounded-[3rem] -z-10 rotate-[-6deg]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[550px] border border-secondary/20 rounded-[3rem] -z-10 rotate-[6deg]"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
