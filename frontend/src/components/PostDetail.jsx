import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Post from './Post'
import { Loader2 } from 'lucide-react'

const PostDetail = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/post/${id}`, { withCredentials: true });
                if (res.data.success) {
                    setPost(res.data.post);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }
        fetchPost();
    }, [id]);

    if (loading) {
        return (
            <div className='flex items-center justify-center h-screen'>
                <Loader2 className='h-8 w-8 animate-spin text-gray-500' />
            </div>
        )
    }

    if (!post) {
        return (
            <div className='flex items-center justify-center h-screen flex-col gap-4'>
                <h1 className='text-xl font-bold'>Post not found</h1>
                <p className='text-gray-500'>The link you followed may be broken, or the post may have been removed.</p>
            </div>
        )
    }

    return (
        <div className='max-w-4xl mx-auto py-10 px-4'>
            <Post post={post} />
        </div>
    )
}

export default PostDetail
