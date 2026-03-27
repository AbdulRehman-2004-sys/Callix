import React, { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../utils/constants";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import ActionCard from "../components/dashboard/ActionCard";
import SessionList from "../components/dashboard/SessionList";
import { useSession } from "../context/sessionContext.jsx";
import { FaExclamationCircle } from "react-icons/fa";

const Dashboard = () => {
  const { user } = useAuth();
  const { createSession, listSessions, error, loading } = useSession();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const dashRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".dash-elem", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, dashRef);
    return () => ctx.revert();
  }, []);

  const handleCreateSession = async () => {
    setCreating(true);
    const result = await createSession();
    if (result.success) {
      navigate(`${ROUTES.HOST}?roomId=${result.session.roomId}`);
    }
    setCreating(false);
  };

  useEffect(() => {
    const load = async () => {
      const result = await listSessions(statusFilter);
      if (result.success) {
        setSessions(result.sessions);
      }
    };
    load();
  }, [listSessions, statusFilter]);

  const handleRejoinSession = (session) => {
    if (session.status === "active") {
      if (session.isHost) {
        navigate(`${ROUTES.HOST}?roomId=${session.roomId}`);
      } else {
        navigate(`${ROUTES.JOIN}?roomId=${session.roomId}`);
      }
    }
  };

  const handleJoinSession = () => {
    navigate(ROUTES.JOIN);
  };
  
  return (
    <div ref={dashRef} className="min-h-screen bg-darkBg text-slate-200 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-[100px] pointer-events-none"></div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="dash-elem mb-8">
          <WelcomeSection userName={user?.name} />
        </div>

        {error && (
          <div className="dash-elem max-w-2xl mx-auto mb-8">
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl shadow-lg backdrop-blur-sm">
              <div className="flex items-center">
                <FaExclamationCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                <span>{error}</span>
              </div>
            </div>
          </div>
        )}

        <div className="dash-elem mb-12">
          <ActionCard
            onCreateSession={handleCreateSession}
            onJoinSession={handleJoinSession}
            creating={creating}
          />
        </div>

        <div className="dash-elem">
          <SessionList
            sessions={sessions}
            loading={loading}
            statusFilter={statusFilter}
            onFilterChange={setStatusFilter}
            onRejoinSession={handleRejoinSession}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
