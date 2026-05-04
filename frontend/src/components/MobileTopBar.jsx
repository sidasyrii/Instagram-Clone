import React from 'react'
import { Heart, MessageCircle, Send } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const MobileTopBar = () => {
    const navigate = useNavigate();
    const { likeNotification } = useSelector(store => store.realTimeNotification);

    return (
        <div className='md:hidden fixed top-0 left-0 w-full h-14 bg-white/80 backdrop-blur-md border-b border-gray-200 z-50 flex items-center justify-between px-4'>
            <h1 
                onClick={() => navigate('/')}
                className='font-bold text-xl italic tracking-tight bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent cursor-pointer'
            >
                InstantChat
            </h1>
            <div className='flex items-center gap-5'>
                <div className='relative cursor-pointer transition-transform active:scale-90' onClick={() => navigate('/notifications')}>
                    <Heart size={24} strokeWidth={2} />
                    {likeNotification.length > 0 && (
                        <span className='absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border-2 border-white'>
                            {likeNotification.length}
                        </span>
                    )}
                </div>
                <div className='cursor-pointer transition-transform active:scale-90' onClick={() => navigate('/chat')}>
                    <Send size={24} strokeWidth={2} className='-rotate-12' />
                </div>
            </div>
        </div>
    )
}

export default MobileTopBar
