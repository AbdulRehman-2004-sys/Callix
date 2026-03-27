import React from "react";
import { APP_CONFIG } from "../../utils/constants";
import { FaCircle, FaExternalLinkAlt, FaSpinner } from "react-icons/fa";
import { formatDate } from "../../utils/helpers";

const SessionList = ({
  sessions,
  loading,
  statusFilter,
  onFilterChange,
  onRejoinSession,
}) => {
  const statusBadge = (status) => {
    const map = {
      active: "bg-secondary/20 text-secondary border border-secondary/30",
      ended: "bg-gray-700/50 text-gray-400 border border-gray-600/50",
    };
    return map[status] || "bg-gray-700/50 text-gray-400 border border-gray-600/50";
  };


  return (
    <div className="mt-16 max-w-5xl mx-auto bg-cardBg rounded-[2rem] shadow-xl border border-gray-800/50 p-8 md:p-10 backdrop-blur-xl relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4 relative z-10">
        <div>
          <h3 className="text-2xl text-white font-bold tracking-tight mb-2">
            {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.HEADING}
          </h3>
          <p className="text-slate-400 text-sm md:text-base">
            {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.DESCRIPTION}
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-darkBg/50 p-2 rounded-xl border border-gray-700/50">
          <label className="text-sm text-slate-400 font-medium px-2">Filter:</label>
          <select
            value={statusFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="py-2 px-4 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent cursor-pointer font-medium text-sm transition-all"
          >
            <option value="all">
              {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.FILTER_ALL}
            </option>
            <option value="active">
              {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.FILTER_ACTIVE}
            </option>
            <option value="ended">
              {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.FILTER_ENDED}
            </option>
          </select>
        </div>
      </div>

      {loading && sessions.length === 0 ? (
        <div className="flex items-center justify-center p-12 text-slate-400">
          <FaSpinner className="animate-spin h-6 w-6 mr-3 text-primary" />
          <span className="font-medium text-lg">{APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.LOADING}</span>
        </div>
      ) : sessions.length === 0 ? (
        <div className="text-slate-400 text-center p-12 bg-darkBg/30 rounded-2xl border border-gray-800 border-dashed font-medium">
          {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.EMPTY}
        </div>
      ) : (
        <div className="space-y-4 relative z-10">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="group bg-darkBg/40 border border-gray-700/50 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 hover:border-primary/50 transition-all hover:bg-darkBg/60 hover:shadow-[0_4px_20px_rgba(139,92,246,0.1)]"
            >
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${statusBadge(s.status)} `}
                  >
                    <FaCircle className="w-2 h-2 mr-2" />
                    {s.status}
                  </span>
                  {s.isHost && (
                    <span className="text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
                      Host
                    </span>
                  )}
                </div>
                <div className="mt-3 text-lg font-bold text-white mb-1">
                  Room : {s.roomId}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <div className="text-slate-400">
                        <span className="text-slate-500 font-medium">Host:</span> <span className="text-slate-300">{s.hostName}</span>
                    </div>
                    <div className="text-slate-400 flex items-center">
                        <span className="text-slate-500 font-medium mr-1">Participants:</span> <span className="text-slate-300">{s.participantCount}</span>
                    </div>
                </div>
                <div className="text-xs text-slate-500 mt-3 font-medium flex items-center">
                  <span className="bg-gray-800 px-2 py-1 rounded inline-block">Started: {s.startedAt ? formatDate(s.startedAt) : "N/A"}</span>
                  {s.endedAt && <span className="bg-gray-800 px-2 py-1 rounded inline-block ml-2">Ended: {formatDate(s.endedAt)}</span>}
                </div>
              </div>
              <div className="flex items-center sm:shrink-0">
                <button
                  onClick={() => onRejoinSession(s)}
                  disabled={s.status !== "active"}
                  className="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-xl hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkBg focus:ring-primary disabled:opacity-40 disabled:grayscale disabled:hover:shadow-none transition-all font-semibold"
                >
                  {s.status === "active" ? (
                    <>
                      {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.REJOIN_BUTTON}
                      <FaExternalLinkAlt className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </>
                  ) : (
                    APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.ENDED_BUTTON
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SessionList;
