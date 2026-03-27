import React from "react";
import { FaCheck, FaCopy, FaInfoCircle } from "react-icons/fa";
import { APP_CONFIG } from "../../utils/constants";

const SessionInfoCard = ({
  roomId,
  shareableLink,
  status,
  participantCount,
  copied,
  onCopyRoomId,
  onCopyLink,
}) => {
  return (
    <div className="bg-cardBg rounded-[1.5rem] shadow-xl p-6 md:p-8 border border-gray-800/50 backdrop-blur-xl group hover:border-primary/30 transition-all">
      <div className="flex items-center mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mr-4 shadow-lg group-hover:scale-105 transition-transform">
          <FaInfoCircle className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          {APP_CONFIG.SESSION_CONTENT.INFO_CARD.HEADING}
        </h2>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-400 mb-2 pl-1">
          {APP_CONFIG.SESSION_CONTENT.INFO_CARD.ROOM_ID_LABEL}
        </label>

        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={roomId}
              readOnly
              className="w-full px-4 py-3.5 border border-gray-700 rounded-xl bg-darkBg/50 font-mono text-lg tracking-widest text-center focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-white placeholder-gray-500 shadow-inner"
            />
          </div>
          <button
            onClick={onCopyRoomId}
            className={`px-5 py-3.5 rounded-xl font-semibold transition-all shadow-md flex-shrink-0 ${copied ? "bg-secondary text-white shadow-secondary/20" : "bg-primary text-white hover:bg-primary/90 shadow-primary/20"}`}
          >
            {copied ? (
              <span className="flex items-center">
                <FaCheck className="w-5 h-5 mr-2" />
                {APP_CONFIG.SESSION_CONTENT.INFO_CARD.COPIED_BUTTON}
              </span>
            ) : (
              <span className="flex items-center">
                <FaCopy className="w-5 h-5 mr-2" />
                {APP_CONFIG.SESSION_CONTENT.INFO_CARD.COPY_BUTTON}
              </span>
            )}
          </button>
        </div>
      </div>
      <div className="mb-8">
        <label className="block text-sm font-medium text-slate-400 mb-2 pl-1">
          {APP_CONFIG.SESSION_CONTENT.INFO_CARD.SHAREABLE_LINK_LABEL}
        </label>

        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={shareableLink}
            readOnly
            className="flex-1 px-4 py-3 border border-gray-700 rounded-xl bg-darkBg/50 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors text-slate-300 shadow-inner"
          />
          <button
            onClick={onCopyLink}
            className={`px-5 py-3 rounded-xl font-semibold transition-all shadow-md flex-shrink-0 ${copied ? "bg-secondary text-white shadow-secondary/20" : "bg-secondary/20 text-secondary hover:bg-secondary/30 border border-secondary/30"}`}
          >
            {copied ? "✓" : "Copy"}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-5 pt-8 border-t border-gray-800/50">
        <div className="bg-secondary/10 p-5 rounded-[1.25rem] border border-secondary/20 flex flex-col justify-center items-center">
          <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2 opacity-80">
            {APP_CONFIG.SESSION_CONTENT.INFO_CARD.STATUS_LABEL}
          </p>
          <p className="text-2xl font-bold text-white capitalize drop-shadow-sm">
            {status}
          </p>
        </div>

        <div className="bg-primary/10 p-5 rounded-[1.25rem] border border-primary/20 flex flex-col justify-center items-center">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2 opacity-80">
            {APP_CONFIG.SESSION_CONTENT.INFO_CARD.PARTICIPANTS_LABEL}
          </p>
          <p className="text-2xl font-bold text-white capitalize drop-shadow-sm">
            {participantCount}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SessionInfoCard;
