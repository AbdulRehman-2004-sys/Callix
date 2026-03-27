import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '../utils/constants';
import { FaVideo } from 'react-icons/fa';

const Header = () => {
    const {isAuthenticated,user,logout} = useAuth();
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const headerRef = useRef(null);
    const dropdownRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(
            headerRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
        );
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        setIsDropdownOpen(false);
        logout();
        navigate(ROUTES.HOME , {replace:true})
    }

  return (
    <header ref={headerRef} className='absolute top-0 left-0 right-0 z-50 bg-transparent w-full mt-2'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex justify-between items-center h-16'>
                    <Link
                     to={'/'}
                     className='flex items-center space-x-3 group'
                    >
                    <div className='w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center transform transition-all group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.5)]'>
                        <FaVideo className='w-6 h-6 text-white'/>
                        </div>
                        <h1 className='text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent'>
                            {APP_CONFIG.APP_NAME}
                        </h1>
                        </Link>

                        <nav className='flex items-center space-x-4'>
                            {isAuthenticated ? (
                                <div className='relative' ref={dropdownRef}>
                                 <button 
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className='flex items-center space-x-2 px-3 py-2 bg-cardBg hover:bg-gray-800/80 rounded-lg border border-gray-700/50 transition-colors focus:outline-none'
                                 >
                                    <div className='w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-md'>
                                        <span className='text-white text-sm font-bold'>
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <span className='text-slate-200 font-medium text-sm hidden sm:inline mr-1'>
                                        {user?.name}
                                    </span>
                                    <svg className={`w-4 h-4 text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                 </button>
                                 
                                 {isDropdownOpen && (
                                     <div 
                                        className='absolute right-0 mt-3 w-48 bg-cardBg border border-gray-700/50 rounded-xl shadow-xl py-2 z-50 backdrop-blur-2xl'
                                        style={{ animation: 'scaleIn 0.2s ease-out forwards', transformOrigin: 'top right' }}
                                     >
                                         <Link 
                                            to={ROUTES.DASHBOARD}
                                            onClick={() => setIsDropdownOpen(false)}
                                            className='block px-4 py-2.5 text-sm text-slate-200 hover:bg-gray-800 hover:text-white transition-colors'
                                         >
                                             Dashboard
                                         </Link>
                                         <button
                                          onClick={handleLogout}
                                          className='block w-full text-left px-4 py-2.5 text-sm font-medium text-red-400 hover:bg-gray-800 hover:text-red-300 transition-colors border-t border-gray-700/50 mt-1 pt-3'
                                         >
                                            Logout
                                         </button>
                                     </div>
                                 )}
                                </div>
                            ): (
                                <>
                                <Link to={ROUTES.LOGIN} className='text-slate-300 hover:text-white font-medium transition-colors'>
                                    Sign In
                                </Link>
                                              <Link
                                 to={ROUTES.REGISTER}
                                  className='px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary transition-all shadow-lg hover:shadow-primary/20'
                                 >
                                    Sign Up
                                 </Link>
                                </>
                            )}

                        </nav>

                </div>

            </div>
            
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes scaleIn {
                  from { opacity: 0; transform: scale(0.95) translateY(-10px); }
                  to { opacity: 1; transform: scale(1) translateY(0); }
              }
            `}} />
    </header>
  )
}

export default Header