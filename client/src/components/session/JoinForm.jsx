import React from "react";
import {
  FaArrowRight,
  FaExclamationCircle,
  FaHome,
  FaInfoCircle,
  FaSpinner,
  FaUsers,
} from "react-icons/fa";
import { APP_CONFIG } from "../../utils/constants";

const JoinForm = ({ roomId, error, loading, onChange, onSubmit }) => {
  return (
    <div className="max-w-2xl mx-auto bg-cardBg rounded-[2rem] shadow-[0_0_40px_rgba(0,0,0,0.3)] p-8 md:p-12 border border-gray-700/50 backdrop-blur-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="text-center mb-10 relative z-10">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-secondary to-emerald-400 rounded-2xl shadow-lg shadow-secondary/20 mb-6 transform hover:scale-105 transition-transform">
          <FaUsers className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
          {APP_CONFIG.SESSION_CONTENT.JOIN_FORM.HEADING}
        </h1>
        <p className="text-lg text-slate-400">
          {APP_CONFIG.SESSION_CONTENT.JOIN_FORM.DESCRIPTION}
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl backdrop-blur-sm relative z-10">
          <div className="flex items-center">
            <FaExclamationCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6 relative z-10">
        <div>
          <label
            htmlFor="roomId"
            className="block text-sm font-medium text-slate-300 mb-3 ml-1"
          >
            {APP_CONFIG.SESSION_CONTENT.JOIN_FORM.ROOM_ID_LABEL}
          </label>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <FaHome className="h-6 w-6 text-gray-500 group-focus-within:text-secondary transition-colors" />
            </div>

            <input
              id="roomId"
              type="text"
              value={roomId}
              onChange={onChange}
              maxLength={12}
              placeholder={
                APP_CONFIG.SESSION_CONTENT.JOIN_FORM.ROOM_ID_PLACEHOLDER
              }
              className="block w-full pl-14 pr-4 py-4 md:py-5 bg-darkBg/60 border border-gray-700 rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-center text-xl md:text-2xl font-mono tracking-[0.2em] uppercase transition-all text-white placeholder-gray-600 shadow-inner"
            />
          </div>

          <p className="mt-4 text-sm text-slate-500 text-center flex items-center justify-center font-medium">
            <FaInfoCircle className="w-4 h-4 mr-2" />
            {APP_CONFIG.SESSION_CONTENT.JOIN_FORM.ROOM_ID_HELP}
          </p>
        </div>

        <button
          type="submit"
          disabled={loading || !roomId.trim()}
          className={`w-full flex justify-center items-center py-4 md:py-5 px-6 bg-gradient-to-r from-secondary to-emerald-400 text-white rounded-xl hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] text-lg font-bold tracking-wide focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-secondary disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed disabled:hover:shadow-none transition-all transform hover:-translate-y-0.5 mt-4`}
        >
          {loading ? (
            <>
              <FaSpinner className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
              {APP_CONFIG.SESSION_CONTENT.JOIN_FORM.BUTTON_LOADING}
            </>
          ) : (
            <>
              {APP_CONFIG.SESSION_CONTENT.JOIN_FORM.BUTTON}
              <FaArrowRight className="w-5 h-5 ml-3 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default JoinForm;
