import React, { useEffect, useRef, useState } from 'react'
import { gsap } from "gsap";
import { useSession } from '../context/sessionContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useZego } from '../hooks/useZego';
import { API_ENDPOINTS, APP_CONFIG, ROUTES } from '../utils/constants';
import api from '../service/api';
import SessionHeader from '../components/session/SessionHeader';
import JoinForm from '../components/session/JoinForm';
import VideoContainer from '../components/session/VideoContainer';
import ParticipantsList from '../components/session/ParticipantsList';

const JoinSession = () => {
  const [roomId, setRoomId] = useState('')
  const [localError, setLocalError] = useState('')
  const [sessionJoined, setSessionJoined] = useState(null);
  const [sessionInfo, setSessionInfo] = useState(null);
  const zegoJoinedRef = useRef(false);
  const [searchParams] = useSearchParams();
  const joinRef = useRef(null);

  const { joinSession, getSession, error } = useSession();
  const navigate = useNavigate();

  const {
    isJoined,
    userHasJoined,
    error: zegoError,
    loading: zegoLoading,
    containerRef,
    joinZegoRoom,
    leaveZegoRoom,
  } = useZego();

  const handleFullScreen = () => {
    const videoContainer = containerRef.current;
    if (!videoContainer) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      videoContainer.requestFullscreen?.().catch(() => { });
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".join-anim", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });
    }, joinRef);
    return () => ctx.revert();
  }, [sessionJoined]);

  //check if room id is exits in URL PARAMS 
  useEffect(() => {
    const urlRoomId = searchParams.get('roomId');
    if (urlRoomId) { 
      setRoomId(urlRoomId)
    }
  }, [searchParams])


  //handle input change
  const handleChange = (e) => {
    setRoomId(e.target.value.toUpperCase().trim());
    setLocalError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('')

    if (!roomId) {
      setLocalError('Please enter a room ID')
      return;
    }

    const result = await joinSession(roomId)

    if (result.success) {
      setSessionInfo(result.session)
      setSessionJoined(true);

      if (result.session.isHost) {
        navigate(`${ROUTES.HOST}?roomId=${roomId}`)
      }
    }

  }

  useEffect(() => {
    if (!sessionJoined || !roomId || zegoJoinedRef.current) {
      return;
    }

    const joinZego = async () => {
      if (containerRef.current) {
        zegoJoinedRef.current = true;
        const zegoResult = await joinZegoRoom(roomId)

        if (!zegoResult.success) {
          console.error("failed to join zego room ", zegoResult.error);
          zegoJoinedRef.current = false;
        }
      } else {
        setTimeout(joinZego, 200)
      }
    }

    joinZego();

    return () => {
      if (zegoJoinedRef.current) {
        leaveZegoRoom();
        zegoJoinedRef.current = false;
      }
    }
  }, [sessionJoined, roomId, joinZegoRoom, leaveZegoRoom, containerRef])


  useEffect(() => {
    if (!sessionJoined || !roomId) return;
    const interval = setInterval(async () => {
      const res = await getSession(roomId)
      if (res.success) {
        setSessionInfo((prev) => {
            if (
              prev &&
              prev.participantCount === res.session.participantCount &&
              prev.status === res.session.status &&
              prev.participants?.length === res.session.participants?.length
            ) {
              return prev;
            }
            return res.session;
          });
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [sessionJoined, roomId, getSession])


  const handleLeave = async () => {
    if (zegoJoinedRef.current) {
      await leaveZegoRoom()
      zegoJoinedRef.current = false
    }

    if (sessionJoined) {
      await api.post(API_ENDPOINTS.SESSION.LEAVE, { roomId })
    }

    navigate(ROUTES.DASHBOARD)
  }

  return (
    <div ref={joinRef} className="min-h-screen bg-darkBg text-slate-200 relative overflow-hidden pt-24">
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-secondary/10 to-transparent pointer-events-none"></div>

      <div className="join-anim">
        <SessionHeader
          title={APP_CONFIG.SESSION_CONTENT.HEADER.JOINING_TITLE}
          roomId={sessionJoined ? roomId : ''}
          onBack={() => navigate(ROUTES.DASHBOARD)}
        />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {!sessionJoined ? (
          <div className="join-anim">
            <JoinForm
              roomId={roomId}
              error={error || localError}
              onChange={handleChange}
              onSubmit={handleSubmit}
            />
          </div>
        ) :
          (

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">

                <div className="join-anim">
                  <VideoContainer
                    containerRef={containerRef}
                    isJoined={isJoined}
                    userHasJoined={userHasJoined}
                    zegoError={zegoError}
                    zegoLoading={zegoLoading}
                    onFullscreen={handleFullScreen}
                    onLeave={handleLeave}
                    leaveButtonText={
                      APP_CONFIG.SESSION_CONTENT.VIDEO.LEAVE_BUTTON
                    }
                  />
                </div>
              </div>

              <div className="lg:col-span-1 join-anim">
                <ParticipantsList
                  participants={sessionInfo?.participants || []}
                  hostId={sessionInfo?.hostId}
                />
              </div>
            </div>
          )}

      </main>
    </div>
  )
}

export default JoinSession