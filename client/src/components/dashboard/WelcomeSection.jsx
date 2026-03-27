import React from 'react'
import { APP_CONFIG } from '../../utils/constants'

const WelcomeSection = ({userName}) => {
  return (
    <div className='text-center mb-12'>
        <h2 className='text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight drop-shadow-md'>
            {APP_CONFIG.DASHBOARD_CONTENT.WELCOME.GREETING.replace('{userName}', userName || 'Guest')}
        </h2>

        <p className='text-xl text-slate-400 max-w-2xl mx-auto'>
            {APP_CONFIG.DASHBOARD_CONTENT.WELCOME.DESCRIPTION}
        </p>
    </div>
  )
}

export default WelcomeSection