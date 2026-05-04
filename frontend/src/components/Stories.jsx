import React from 'react'
import { useSelector } from 'react-redux'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'

const Stories = () => {
    const { suggestedUsers } = useSelector(store => store.auth);

    return (
        <div className='flex items-center gap-4 overflow-x-auto p-4 bg-white border-b border-gray-200 no-scrollbar'>
            {/* Current User Story */}
            <div className='flex flex-col items-center gap-1 min-w-[70px]'>
                <div className='p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 to-fuchsia-600'>
                    <div className='p-[2px] bg-white rounded-full'>
                        <Avatar className='w-14 h-14 border-2 border-white'>
                            <AvatarImage src='https://github.com/shadcn.png' />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                    </div>
                </div>
                <span className='text-xs truncate w-full text-center'>Your Story</span>
            </div>

            {/* Suggested Users as Stories */}
            {suggestedUsers?.map((u) => (
                <div key={u._id} className='flex flex-col items-center gap-1 min-w-[70px] cursor-pointer'>
                    <div className='p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 to-fuchsia-600'>
                        <div className='p-[2px] bg-white rounded-full'>
                            <Avatar className='w-14 h-14'>
                                <AvatarImage src={u.profilePicture} />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                    <span className='text-xs truncate w-full text-center'>{u.username}</span>
                </div>
            ))}
        </div>
    )
}

export default Stories
