import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link } from 'react-router-dom'
import { Heart, MessageCircle, UserPlus } from 'lucide-react'

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/user/notifications`, { withCredentials: true });
                if (res.data.success) {
                    setNotifications(res.data.notifications);
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchNotifications();
    }, []);

    return (
        <div className='flex-1 p-4 md:p-8 overflow-y-auto'>
            <div className='max-w-2xl mx-auto'>
                <h1 className='font-bold text-2xl mb-8'>Notifications</h1>
                <div className='flex flex-col gap-4'>
                    {
                        notifications.length > 0 ? (
                            notifications.map((notification) => (
                                <div key={notification._id} className='flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-100 transition-all'>
                                    <div className='flex items-center gap-3'>
                                        <Link to={`/profile/${notification.sender?._id}`}>
                                            <Avatar>
                                                <AvatarImage src={notification.sender?.profilePicture} />
                                                <AvatarFallback>CN</AvatarFallback>
                                            </Avatar>
                                        </Link>
                                        <div>
                                            <p className='text-sm'>
                                                <Link to={`/profile/${notification.sender?._id}`} className='font-bold hover:underline'>
                                                    {notification.sender?.username}
                                                </Link>
                                                {
                                                    notification.type === 'like' ? ' liked your post.' :
                                                    notification.type === 'comment' ? ' commented on your post.' :
                                                    ' started following you.'
                                                }
                                                <span className='text-xs text-gray-400 ml-2'>
                                                    {new Date(notification.createdAt).toLocaleDateString()}
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                    {
                                        notification.post && (
                                            <Link to={`/profile/${notification.receiver}`} className='w-12 h-12 flex-shrink-0'>
                                                <img src={notification.post.image} alt="post" className='w-full h-full object-cover rounded-sm' />
                                            </Link>
                                        )
                                    }
                                    {
                                        notification.type === 'follow' && (
                                            <UserPlus className='text-blue-500' size={20} />
                                        )
                                    }
                                </div>
                            ))
                        ) : (
                            <div className='text-center py-20'>
                                <p className='text-gray-500'>No notifications yet.</p>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default Notifications
