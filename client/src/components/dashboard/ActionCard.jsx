import React from "react";
import { FaPlus, FaSpinner, FaUsers } from "react-icons/fa";
import { APP_CONFIG } from "../../utils/constants";

const ActionCard = ({ onCreateSession, onJoinSession, creating }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <div className="bg-cardBg border border-gray-700/50 backdrop-blur-xl rounded-[2rem] shadow-[0_0_30px_rgba(0,0,0,0.2)] p-8 md:p-10 hover:border-primary/50 transition-all transform hover:-translate-y-1 group relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[40px] pointer-events-none group-hover:bg-primary/20 transition-all"></div>
        <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl mb-8 mx-auto shadow-lg shadow-primary/20 transform group-hover:scale-105 transition-transform">
          <FaPlus className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4 text-center tracking-tight">
          {APP_CONFIG.DASHBOARD_CONTENT.ACTION_CARDS.HOST.TITLE}
        </h3>
        <p className="text-slate-400 mb-8 text-center text-lg leading-relaxed">
          {APP_CONFIG.DASHBOARD_CONTENT.ACTION_CARDS.HOST.DESCRIPTION}
        </p>

        <button
          onClick={onCreateSession}
          disabled={creating}
          className="w-full px-6 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg transition-all transform hover:scale-[1.02]"
        >
          {creating ? (
            <span className="flex items-center justify-center">
              <FaSpinner className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
              {APP_CONFIG.DASHBOARD_CONTENT.ACTION_CARDS.HOST.BUTTON_LOADING}
            </span>
          ) : (
            APP_CONFIG.DASHBOARD_CONTENT.ACTION_CARDS.HOST.BUTTON
          )}
        </button>
      </div>

      <div className="bg-cardBg border border-gray-700/50 backdrop-blur-xl rounded-[2rem] shadow-[0_0_30px_rgba(0,0,0,0.2)] p-8 md:p-10 hover:border-secondary/50 transition-all transform hover:-translate-y-1 group relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-[40px] pointer-events-none group-hover:bg-secondary/20 transition-all"></div>
        <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-secondary to-emerald-400 rounded-2xl mb-8 mx-auto shadow-lg shadow-secondary/20 transform group-hover:scale-105 transition-transform">
          <FaUsers className="w-8 h-8 text-white" />
        </div>

        <h3 className="text-2xl font-bold text-white mb-4 text-center tracking-tight">
          {APP_CONFIG.DASHBOARD_CONTENT.ACTION_CARDS.JOIN.TITLE}
        </h3>
        <p className="text-slate-400 mb-8 text-center text-lg leading-relaxed">
          {APP_CONFIG.DASHBOARD_CONTENT.ACTION_CARDS.JOIN.DESCRIPTION}
        </p>

        <button
          onClick={onJoinSession}
          className="w-full px-6 py-4 bg-gradient-to-r from-secondary to-emerald-400 text-white rounded-xl hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-secondary disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg transition-all transform hover:scale-[1.02]"
        >
          {APP_CONFIG.DASHBOARD_CONTENT.ACTION_CARDS.JOIN.BUTTON}
        </button>
      </div>
    </div>
  );
};

export default ActionCard;
