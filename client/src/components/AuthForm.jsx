import React from "react";
import {
  FaEnvelope,
  FaExclamationCircle,
  FaLock,
  FaShieldAlt,
  FaSpinner,
  FaUser,
  FaUserPlus,
  FaVideo,
} from "react-icons/fa";
import { APP_CONFIG, ROUTES } from "../utils/constants";
import { Link } from "react-router-dom";

const AuthForm = ({
  mode,
  formData,
  onChange,
  onSubmit,
  loading,
  error,
  localError,
}) => {
  const isLogin = mode === "login";

  // Using the new app theme colors regardless of login/register, 
  // but with slight gradient variations for visual distinction.
  const gradientPrimary = isLogin 
        ? "bg-gradient-to-br from-primary to-accent" 
        : "bg-gradient-to-br from-secondary to-accent";
        
  const btnGradient = isLogin
        ? "bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
        : "bg-gradient-to-r from-secondary to-accent hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]";

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-darkBg relative overflow-hidden">
        
      {/* Decorative background blobs to enhance glassmorphism */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] opacity-40 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] opacity-30 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full mix-blend-screen filter blur-[120px] opacity-20 pointer-events-none"></div>

      <div className="max-w-md w-full relative z-10 auth-anim" style={{ animation: "fadeInUp 0.6s ease-out forwards" }}>
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2">
            <div
            className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl shadow-lg mb-4 ${gradientPrimary}`}
          >
            {isLogin ? (
              <FaVideo className="w-8 h-8 text-white" />
            ) : (
              <FaUserPlus className="w-8 h-8 text-white" />
            )}
          </div>

          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            {isLogin ? APP_CONFIG.APP_NAME : `Join ${APP_CONFIG.APP_NAME}`}
          </h1>
          </div>
          <p className="text-slate-400">
            {isLogin
              ? APP_CONFIG.APP_TAGLINE
              : "Start your learning journey today"}
          </p>
        </div>

        <div className="bg-cardBg/80 backdrop-blur-2xl rounded-[2rem] shadow-[0_0_50px_rgba(0,0,0,0.3)] p-8 border border-gray-700/50">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white text-center">
              {isLogin
                ? APP_CONFIG.AUTH_CONTENT.LOGIN.HEADING
                : APP_CONFIG.AUTH_CONTENT.REGISTER.HEADING}
            </h2>

            <p className="mt-2 text-center text-sm text-slate-400">
              {isLogin
                ? APP_CONFIG.AUTH_CONTENT.LOGIN.DESCRIPTION
                : APP_CONFIG.AUTH_CONTENT.REGISTER.DESCRIPTION}
            </p>
          </div>

          <form
            className={isLogin ? "space-y-5" : "space-y-4"}
            onSubmit={onSubmit}
          >
            {(error || localError) && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl flex items-start backdrop-blur-sm">
                <FaExclamationCircle className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{error || localError}</span>
              </div>
            )}

            {!isLogin && (
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-300 mb-2"
                >
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaUser className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name || ""}
                    onChange={onChange}
                    className="block w-full pl-11 pr-4 py-3.5 bg-darkBg/60 border border-gray-700/50 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaEnvelope className="h-4 w-4 text-slate-500" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email || ""}
                  onChange={onChange}
                  className="block w-full pl-11 pr-4 py-3.5 bg-darkBg/60 border border-gray-700/50 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaLock className="h-4 w-4 text-slate-500" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  required
                  value={formData.password || ""}
                  onChange={onChange}
                  className="block w-full pl-11 pr-4 py-3.5 bg-darkBg/60 border border-gray-700/50 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                  placeholder={isLogin ? 'Enter your password' : 'Minimum 6 characters'}
                />
              </div>
            </div>

             {!isLogin && (
               <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-300 mb-2"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaShieldAlt className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete='new-password'
                    required
                    value={formData.confirmPassword || ""}
                    onChange={onChange}
                    className="block w-full pl-11 pr-4 py-3.5 bg-darkBg/60 border border-gray-700/50 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                    placeholder='Re-enter your password'
                  />
                </div>
              </div>
             )}

             <button
              type="submit"
              disabled={loading}
              className={`w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-xl text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-1 ${btnGradient} ${!isLogin ? 'mt-8' : 'mt-6'}`}
             >
            {loading ? (
                <>
                  <FaSpinner className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"/>
                  {isLogin ? 'Signing in...': 'Creating account...'}
                </>
            ): (
                isLogin ? 'Sign In' : 'Create Account'
            )}
             </button>
          </form>

          <div className="mt-8 text-center border-t border-gray-700/50 pt-6">
            <p className="text-sm text-slate-400">
                {isLogin ? (
                    <>
                     Don't have an account?{' '}
                     <Link to={ROUTES.REGISTER} className="font-semibold text-primary hover:text-accent transition-colors">
                      Create one now
                     </Link>
                    </>
                ): (
                    <>
                       Already have an account?{' '}
                     <Link to={ROUTES.LOGIN} className="font-semibold text-secondary hover:text-accent transition-colors">
                      Sign in here
                     </Link>
                    </>
                )}
            </p>
          </div>
        </div>
      </div>

      {/* Global CSS for lightweight keyframe animation if GSAP isn't mapped to this page natively */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default AuthForm;
