import React from 'react'
import { FaUsers } from 'react-icons/fa'
import { APP_CONFIG } from '../../utils/constants'

const ParticipantsList = ({ participants, hostId }) => {

  if (!participants || participants.length === 0) {
    return (
      <div className='bg-cardBg rounded-[1.5rem] shadow-xl p-6 border border-gray-800/50 backdrop-blur-xl sticky top-24'>
        <div className='flex items-center mb-6'>
          <div className='w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center mr-3'>
            <FaUsers className='w-5 h-5 text-primary' />
          </div>
          <h2 className='text-xl font-bold text-white tracking-tight'>
            {APP_CONFIG.SESSION_CONTENT.PARTICIPANTS.HEADING}
          </h2>

        </div>
        <div className='text-center py-8 bg-darkBg/30 rounded-xl border border-gray-800 border-dashed'>
          <p className='text-sm font-medium text-slate-400'>
            {APP_CONFIG.SESSION_CONTENT.PARTICIPANTS.EMPTY_MESSAGE}
          </p>
        </div>

      </div>
    )
  }


  const hostParticipants = participants.filter((p) => p.userId === hostId);
  const otherParticipants = participants.filter((p) => p.userId !== hostId)
  return (
    <div className='bg-cardBg rounded-[1.5rem] shadow-xl p-6 border border-gray-800/50 backdrop-blur-xl sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto no-scrollbar'>
      <div className='flex items-center mb-6 sticky top-0 bg-cardBg/90 py-2 z-10 backdrop-blur-md'>
        <div className='w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center mr-3'>
          <FaUsers className='w-5 h-5 text-primary' />
        </div>
        <h2 className='text-xl font-bold text-white tracking-tight'>
          {APP_CONFIG.SESSION_CONTENT.PARTICIPANTS.HEADING} <span className="text-slate-400 text-base font-medium ml-1">({participants.length})</span>
        </h2>

      </div>

      <div className='space-y-3 pb-4'>
        {hostParticipants.map((p) => (
          <div key={p.userId} className='p-4 bg-primary/10 rounded-xl border border-primary/20 hover:border-primary/40 transition-colors'>
            <div className='flex items-center'>
              <div className='w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mr-4 shadow-lg shadow-primary/20'>
                <span className="text-white font-bold text-lg">
                  {p.userName?.charAt(0)?.toUpperCase()}
                </span>
              </div>
              <div>
                <p className='font-bold text-white relative top-0.5'>
                  {p.userName}
                </p>
                <p className='text-xs text-primary font-bold uppercase tracking-wider mt-0.5'>
                  {APP_CONFIG.SESSION_CONTENT.PARTICIPANTS.HOST_LABEL}
                </p>
              </div>
            </div>
          </div>
        ))}


        {otherParticipants.length > 0 && (
          <div className='pt-4 pb-2'>
            <div className='text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 px-1'>
              {APP_CONFIG.SESSION_CONTENT.PARTICIPANTS.JOINED_USERS_LABEL}
            </div>

            <div className='space-y-2'>
              {otherParticipants.map((p) => (
                <div key={p.userId} className='p-3 bg-darkBg/50 rounded-xl border border-gray-700/50 flex items-center hover:bg-darkBg/80 transition-colors'>
                  <div className='w-10 h-10 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center mr-3 text-slate-300 font-bold shadow-inner'>
                    {p.userName?.charAt(0)?.toUpperCase()}
                  </div>
                  <div>
                    <p className='font-semibold text-slate-200'>
                      {p.userName}
                    </p>
                    <p className='text-xs text-slate-500 font-medium'>
                      {APP_CONFIG.SESSION_CONTENT.PARTICIPANTS.PARTICIPANT_LABEL}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default ParticipantsList