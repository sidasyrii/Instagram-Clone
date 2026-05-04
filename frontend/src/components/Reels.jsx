import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Post from './Post'
import { Loader2 } from 'lucide-react'

const Reels = () => {
    const [reels, setReels] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchReels = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/post/reels/all`, { withCredentials: true });
                if (res.data.success) {
                    setReels(res.data.posts);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }
        fetchReels();
    }, []);

    return (
        <div className='flex-1 p-4 md:p-8 overflow-y-auto flex flex-col items-center gap-10 bg-gray-50'>
            <div className='max-w-md w-full'>
                <h1 className='font-bold text-2xl mb-8 text-center'>Reels</h1>
                {
                    loading ? (
                        <div className='flex justify-center py-10'>
                            <Loader2 className='animate-spin h-10 w-10 text-gray-400' />
                        </div>
                    ) : reels.length === 0 ? (
                        <div className='text-center py-20 text-gray-500'>
                            No reels found. Start by uploading a video!
                        </div>
                    ) : (
                        reels.map((reel) => (
                            <div key={reel._id} className='bg-white shadow-xl rounded-lg mb-10 overflow-hidden'>
                                <Post post={reel} />
                            </div>
                        ))
                    )
                }
            </div>
        </div>
    )
}

export default Reels
