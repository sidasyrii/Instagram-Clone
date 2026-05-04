import { Archive, Heart, Home, LogOut, Menu, MessageCircle, PlusSquare, Search, TrendingUp, Video } from 'lucide-react'
import React, { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { toast } from 'sonner'
import axios from 'axios'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setAuthUser } from '@/redux/authSlice'
import CreatePost from './CreatePost'
import { setPosts, setSelectedPost } from '@/redux/postSlice'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import { Button } from './ui/button'
import { Separator } from './ui/separator'

const LeftSidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useSelector(store => store.auth);
    const { likeNotification } = useSelector(store => store.realTimeNotification);
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);


    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/user/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setAuthUser(null));
                dispatch(setSelectedPost(null));
                dispatch(setPosts([]));
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }

    const sidebarHandler = (textType) => {
        if (textType === 'Logout') {
            logoutHandler();
        } else if (textType === "Create") {
            setOpen(true);
        } else if (textType === "Profile") {
            navigate(`/profile/${user?._id}`);
        } else if (textType === "Home") {
            navigate("/");
        } else if (textType === 'Messages') {
            navigate("/chat");
        } else if (textType === 'Search') {
            navigate("/search");
        } else if (textType === 'Explore') {
            navigate("/explore");
        } else if (textType === 'Notifications') {
            navigate("/notifications");
        } else if (textType === 'Archives') {
            navigate("/archives");
        } else if (textType === 'Reels') {
            navigate("/reels");
        }
    }

    const sidebarItems = [
        { icon: <Home />, text: "Home", path: "/" },
        { icon: <Search />, text: "Search", path: "/search" },
        { icon: <TrendingUp />, text: "Explore", path: "/explore" },
        { icon: <Video />, text: "Reels", path: "/reels" },
        { icon: <MessageCircle />, text: "Messages", path: "/chat" },
        { icon: <Heart />, text: "Notifications", path: "/notifications" },
        { icon: <Archive />, text: "Archives", path: "/archives" },
        { icon: <PlusSquare />, text: "Create", path: null },
    ]

    const mobileNavItems = [
        { icon: <Home />, text: "Home", path: "/" },
        { icon: <Search />, text: "Search", path: "/search" },
        { icon: <PlusSquare />, text: "Create", path: null },
        { icon: <Video />, text: "Reels", path: "/reels" },
    ]

    const isActive = (path) => {
        if (!path) return false;
        if (path === '/' && location.pathname === '/') return true;
        if (path !== '/' && location.pathname.startsWith(path)) return true;
        return false;
    }

    return (
        <>
            {/* Desktop Sidebar */}
            <div className='hidden md:flex fixed top-0 left-0 h-screen border-r border-gray-200 z-50 bg-white md:w-20 lg:w-[16%] flex-col px-3 pb-5 transition-all duration-300'>
                <div className='my-8 px-3'>
                    <h1 className='hidden lg:block font-bold text-2xl italic tracking-tight bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent'>InstantChat</h1>
                    <div className='lg:hidden flex justify-center'>
                         <div className='w-8 h-8 rounded-lg bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' />
                    </div>
                </div>
                
                <div className='flex flex-col gap-1 flex-1'>
                    {
                        sidebarItems.map((item, index) => {
                            const active = isActive(item.path);
                            return (
                                <div 
                                    onClick={() => sidebarHandler(item.text)} 
                                    key={index} 
                                    className={`flex items-center gap-4 relative group hover:bg-gray-100 cursor-pointer rounded-xl p-3 my-1 transition-all duration-200 ${active ? 'font-bold' : 'font-normal'}`}
                                >
                                    <div className={`transition-transform duration-200 group-hover:scale-110 ${active ? 'scale-110' : ''}`}>
                                        {React.cloneElement(item.icon, { 
                                            strokeWidth: active ? 2.5 : 2,
                                            size: 24,
                                            className: active ? 'text-black' : 'text-gray-700'
                                        })}
                                    </div>
                                    <span className={`hidden lg:block text-sm ${active ? 'text-black' : 'text-gray-700'}`}>{item.text}</span>
                                    {
                                        item.text === "Notifications" && likeNotification.length > 0 && (
                                            <div className='bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center absolute top-2 left-6 border-2 border-white'>
                                                {likeNotification.length}
                                            </div>
                                        )
                                    }
                                </div>
                            )
                        })
                    }
                    
                    <div 
                        onClick={() => navigate(`/profile/${user?._id}`)} 
                        className={`flex items-center gap-4 relative group hover:bg-gray-100 cursor-pointer rounded-xl p-3 my-1 transition-all duration-200 ${isActive(`/profile/${user?._id}`) ? 'font-bold' : ''}`}
                    >
                        <Avatar className={`w-6 h-6 border transition-all ${isActive(`/profile/${user?._id}`) ? 'border-black ring-2 ring-gray-100' : 'border-transparent'}`}>
                            <AvatarImage src={user?.profilePicture} alt="@shadcn" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <span className='hidden lg:block text-sm'>Profile</span>
                    </div>
                </div>

                <div className='mt-auto flex flex-col gap-2'>
                    <Separator className='mb-2 bg-gray-100' />
                    <Popover>
                        <PopoverTrigger asChild>
                            <div className='flex items-center gap-4 group hover:bg-gray-100 cursor-pointer rounded-xl p-3 transition-all duration-200'>
                                <Menu size={24} className='group-hover:scale-110 transition-transform' />
                                <span className='hidden lg:block text-sm'>More</span>
                            </div>
                        </PopoverTrigger>
                        <PopoverContent className='w-64 p-2 rounded-xl mb-2' align='start'>
                            <Button variant='ghost' className='w-full justify-start gap-3 rounded-lg py-6' onClick={() => sidebarHandler('Archives')}>
                                <Archive size={20} />
                                <span>Archives</span>
                            </Button>
                            <Button variant='ghost' className='w-full justify-start gap-3 rounded-lg py-6 text-red-500 hover:text-red-600 hover:bg-red-50' onClick={logoutHandler}>
                                <LogOut size={20} />
                                <span>Logout</span>
                            </Button>
                        </PopoverContent>
                    </Popover>
                </div>
            </div>

            {/* Mobile Bottom Nav */}
            <div className='md:hidden fixed bottom-0 left-0 w-full h-14 bg-white border-t border-gray-200 z-50 flex items-center justify-around px-2 shadow-[0_-1px_10px_rgba(0,0,0,0.05)]'>
                {
                    mobileNavItems.map((item, index) => (
                        <div key={index} onClick={() => sidebarHandler(item.text)} className={`cursor-pointer p-2 rounded-lg transition-transform active:scale-90 ${isActive(item.path) ? 'text-black' : 'text-gray-600'}`}>
                            {React.cloneElement(item.icon, { 
                                size: 24,
                                strokeWidth: isActive(item.path) ? 2.5 : 2
                            })}
                        </div>
                    ))
                }
                <div onClick={() => navigate(`/profile/${user?._id}`)} className='cursor-pointer p-2 active:scale-90'>
                    <Avatar className={`w-7 h-7 border transition-all ${isActive(`/profile/${user?._id}`) ? 'border-black ring-2 ring-gray-100' : 'border-transparent'}`}>
                        <AvatarImage src={user?.profilePicture} alt="profile" />
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                </div>
            </div>

            <CreatePost open={open} setOpen={setOpen} />
        </>
    )
}

export default LeftSidebar