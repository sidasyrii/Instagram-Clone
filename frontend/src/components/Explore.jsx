import React from 'react'
import { useSelector } from 'react-redux'
import { Heart, MessageCircle } from 'lucide-react'

const Explore = () => {
    const { allPosts } = useSelector((store) => store.post);

    return (
        <div className='w-full max-w-5xl mx-auto px-0 sm:px-4 py-4 sm:py-8'>
            <div className='grid grid-cols-3 gap-0.5 sm:gap-4 md:gap-6'>
                {
                    allPosts?.map((post) => (
                        <div key={post?._id} className='relative group aspect-square cursor-pointer overflow-hidden bg-gray-100'>
                            {post?.type === 'video' ? (
                                <video
                                    src={post?.video}
                                    className='w-full h-full object-cover'
                                />
                            ) : (
                                <img
                                    src={post?.image}
                                    alt="post"
                                    className='w-full h-full object-cover'
                                />
                            )}
                            
                            {post?.type === 'video' && (
                                <div className="absolute top-2 right-2 text-white drop-shadow-md">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                                    </svg>
                                </div>
                            )}

                            <div className='absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
                                <div className='flex items-center text-white space-x-6'>
                                    <div className='flex items-center gap-1.5'>
                                        <Heart fill="white" size={22} />
                                        <span className='font-bold text-lg'>{post?.likes.length}</span>
                                    </div>
                                    <div className='flex items-center gap-1.5'>
                                        <MessageCircle fill="white" size={22} />
                                        <span className='font-bold text-lg'>{post?.comments.length}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Explore
