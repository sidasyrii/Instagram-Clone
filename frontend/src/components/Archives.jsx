import React from 'react'
import { useSelector } from 'react-redux'
import { Heart, MessageCircle } from 'lucide-react'

const Archives = () => {
    const { allPosts } = useSelector((store) => store.post);
    // In a real app, you'd filter for archived posts. 
    // For this demo, let's assume archived posts have a specific flag or we just show a subset.
    const archivedPosts = allPosts?.filter(p => p.isArchived) || [];

    return (
        <div className='w-full max-w-5xl mx-auto px-0 sm:px-4 py-4 sm:py-8'>
            <div className='mb-6 px-4 sm:px-0'>
                <h1 className='text-2xl font-bold'>Archive</h1>
                <p className='text-gray-500 text-sm'>Only you can see what you've archived.</p>
            </div>
            
            <div className='grid grid-cols-3 gap-0.5 sm:gap-4 md:gap-6'>
                {
                    archivedPosts.length > 0 ? (
                        archivedPosts.map((post) => (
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
                    ) : (
                        <div className='col-span-3 flex flex-col items-center justify-center py-20 text-gray-400'>
                            <Archive size={64} className='mb-4' />
                            <p className='text-lg font-medium'>No archived posts</p>
                        </div>
                    )
                }
            </div>
        </div>
    )
}

import { Archive } from 'lucide-react'
export default Archives
