import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { setSelectedUser } from '@/redux/authSlice';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { MessageCircleCode } from 'lucide-react';
import Messages from './Messages';
import axios from 'axios';
import { setMessages } from '@/redux/chatSlice';

import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

const ChatPage = () => {
    const [textMessage, setTextMessage] = useState("");
    const { user, suggestedUsers, selectedUser } = useSelector(store => store.auth);
    const { onlineUsers, messages } = useSelector(store => store.chat);
    const dispatch = useDispatch();

    const sendMessageHandler = async (receiverId) => {
        try {
            const res = await axios.post(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/message/send/${receiverId}`, { textMessage }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setMessages([...messages, res.data.newMessage]));
                setTextMessage("");
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        return () => {
            dispatch(setSelectedUser(null));
        }
    },[]);

    return (
        <div className='flex h-[calc(100vh-112px)] md:h-screen w-full bg-white'>
            <section className={`${selectedUser ? 'hidden md:block' : 'block'} w-full md:w-80 lg:w-96 border-r border-gray-200 flex flex-col`}>
                <div className='p-4 border-b border-gray-100 flex items-center justify-between'>
                    <h1 className='font-bold text-xl'>{user?.username}</h1>
                    <MessageCircleCode className='w-5 h-5 text-gray-500' />
                </div>
                <ScrollArea className='flex-1'>
                    <div className='flex flex-col'>
                        {
                            suggestedUsers.map((suggestedUser) => {
                                const isOnline = onlineUsers.includes(suggestedUser?._id);
                                return (
                                    <div 
                                        key={suggestedUser?._id}
                                        onClick={() => dispatch(setSelectedUser(suggestedUser))} 
                                        className={`flex gap-3 items-center p-3 hover:bg-gray-50 cursor-pointer transition-colors ${selectedUser?._id === suggestedUser?._id ? 'bg-gray-100' : ''}`}
                                    >
                                        <div className='relative'>
                                            <Avatar className='w-12 h-12 border'>
                                                <AvatarImage src={suggestedUser?.profilePicture} />
                                                <AvatarFallback>CN</AvatarFallback>
                                            </Avatar>
                                            {isOnline && <div className='absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full' />}
                                        </div>
                                        <div className='flex flex-col overflow-hidden'>
                                            <span className='font-medium truncate text-sm'>{suggestedUser?.username}</span>
                                            <span className={`text-[11px] ${isOnline ? 'text-green-600' : 'text-gray-400'}`}>
                                                {isOnline ? 'Active now' : 'Offline'}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </ScrollArea>

            </section>
            {
                selectedUser ? (
                    <section className='flex-1 flex flex-col h-full bg-[#fafafa] md:bg-white'>
                        <div className='flex gap-3 items-center px-4 py-3 border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-10'>
                            <Button variant="ghost" size="icon" className="md:hidden -ml-2" onClick={() => dispatch(setSelectedUser(null))}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                </svg>
                            </Button>
                            <Avatar className='w-9 h-9 border'>
                                <AvatarImage src={selectedUser?.profilePicture} alt='profile' />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                            <div className='flex flex-col'>
                                <span className='font-semibold text-sm leading-none'>{selectedUser?.username}</span>
                                <span className='text-[10px] text-gray-500 mt-1'>
                                    {onlineUsers.includes(selectedUser?._id) ? 'Active now' : 'Offline'}
                                </span>
                            </div>
                        </div>
                        <div className='flex-1 overflow-hidden relative'>
                           <Messages selectedUser={selectedUser} />
                        </div>
                        <div className='p-4'>
                            <div className='flex items-center gap-2 p-2 px-4 border border-gray-300 rounded-full bg-white focus-within:ring-1 focus-within:ring-gray-400 transition-all'>
                                <Input 
                                    value={textMessage} 
                                    onChange={(e) => setTextMessage(e.target.value)} 
                                    type="text" 
                                    className='flex-1 border-none shadow-none focus-visible:ring-0 p-0 h-9 text-sm' 
                                    placeholder="Message..." 
                                    onKeyDown={(e) => e.key === 'Enter' && sendMessageHandler(selectedUser?._id)}
                                />
                                <Button 
                                    variant="ghost" 
                                    className={`font-bold text-sm ${textMessage ? 'text-[#0095F6]' : 'text-[#0095F6]/40'} hover:bg-transparent px-0`}
                                    onClick={() => sendMessageHandler(selectedUser?._id)}
                                    disabled={!textMessage}
                                >
                                    Send
                                </Button>
                            </div>
                        </div>
                    </section>
                ) : (
                    <div className='hidden md:flex flex-1 flex-col items-center justify-center bg-white p-4 text-center'>
                        <div className='w-24 h-24 rounded-full border-2 border-black flex items-center justify-center mb-4'>
                            <MessageCircleCode className='w-12 h-12' strokeWidth={1} />
                        </div>
                        <h1 className='text-xl font-medium'>Your messages</h1>
                        <span className='text-gray-500 text-sm mt-1'>Send private photos and messages to a friend or group.</span>
                        <Button className='mt-6 bg-[#0095F6] hover:bg-[#1877f2] h-9 px-6 font-semibold'>Send message</Button>
                    </div>
                )
            }
        </div>
    )
}

export default ChatPage