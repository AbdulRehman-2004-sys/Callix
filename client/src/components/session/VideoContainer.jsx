import React from "react";
import {
  FaExclamationCircle,
  FaExpand,
  FaSpinner,
  FaVideo,
} from "react-icons/fa";
import { APP_CONFIG } from "../../utils/constants";

const VideoContainer = ({
  containerRef,
  isJoined,
  userHasJoined,
  zegoError,
  zegoLoading,
  onFullscreen,
  onLeave,
  leaveButtonText,
}) => {
  return (
    <div className="bg-cardBg rounded-[1.5rem] shadow-xl border border-gray-800/50 p-6 md:p-8 backdrop-blur-xl group hover:border-primary/20 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-white flex items-center tracking-tight">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center mr-3 flex-shrink-0">
            <FaVideo className="w-5 h-5 text-primary" />
          </div>
          {APP_CONFIG.SESSION_CONTENT.VIDEO.TITLE}
        </h2>
        <div className="flex items-center space-x-4">
          {isJoined && (
            <span className="flex items-center text-sm text-secondary font-bold bg-secondary/10 px-3 py-1.5 rounded-full border border-secondary/20">
              <span className="w-2 h-2 bg-secondary rounded-full mr-2 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              {APP_CONFIG.SESSION_CONTENT.VIDEO.CONNECTED}
            </span>
          )}

          <button
            onClick={onFullscreen}
            className="px-4 py-2 text-sm font-semibold text-slate-300 bg-gray-800 border border-gray-700 rounded-xl hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary transition-all flex items-center"
          >
            <FaExpand className="mr-2 w-4 h-4" />{" "}
            {APP_CONFIG.SESSION_CONTENT.VIDEO.FULLSCREEN}
          </button>
        </div>
      </div>

      {zegoError && (
        <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl backdrop-blur-sm">
          <div className="flex items-center">
            <FaExclamationCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            <span className="text-sm font-medium">{zegoError}</span>
          </div>
        </div>
      )}

      <div className="relative group/video">
        <div
            ref={containerRef}
            className="w-full h-[calc(100vh-240px)] min-h-[400px] rounded-2xl overflow-hidden bg-darkBg border border-gray-700/50 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] zego-container-dark"
        />
        {/* Placeholder overlay if not joined/loading could go here conceptually, but Zego attaches to the ref */}
      </div>

        {zegoLoading && (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center text-slate-400 bg-darkBg/50 px-6 py-3 rounded-full border border-gray-800">
              <FaSpinner className="animate-spin h-5 w-5 mr-3 text-primary" />
              <span className="font-medium tracking-wide">{APP_CONFIG.SESSION_CONTENT.VIDEO.CONNECTING}</span>
            </div>
          </div>
        )}

        {onLeave && !userHasJoined && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={onLeave}
              className="px-8 py-3.5 font-bold text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl hover:from-red-500 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-red-500 shadow-lg shadow-red-900/30 transition-all transform hover:scale-[1.02]"
            >

                {leaveButtonText || APP_CONFIG.SESSION_CONTENT.VIDEO.LEAVE_BUTTON}
            </button>
          </div>
        )}
    </div>
  );
};

export default VideoContainer;
