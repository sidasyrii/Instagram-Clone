import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Search, Copy, Check, Share2, Loader2 } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'sonner';

const ShareDialog = ({ open, setOpen, post }) => {
    const [search, setSearch] = useState("");
    const [copied, setCopied] = useState(false);
    const [sendingId, setSendingId] = useState(null);
    const { suggestedUsers } = useSelector(store => store.auth);

    const postUrl = `${window.location.origin}/post/${post?._id}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(postUrl);
        setCopied(true);
        toast.success("Link copied to clipboard");
        setTimeout(() => setCopied(false), 2000);
    }

    const handleWebShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Check out this post on InstantChat',
                    text: post?.caption,
                    url: postUrl,
                });
            } catch (error) {
                console.log("Error sharing", error);
            }
        } else {
            handleCopy();
        }
    }

    const handleSendToUser = async (user) => {
        setSendingId(user._id);
        try {
            const message = `Check out this post: ${postUrl}`;
            const res = await axios.post(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/message/send/${user._id}`, 
                { textMessage: message }, 
                { withCredentials: true }
            );
            if (res.data.success) {
                toast.success(`Post sent to ${user.username}`);
            }
        } catch (error) {
            toast.error("Failed to send post");
        } finally {
            setSendingId(null);
        }
    }

    const filteredUsers = suggestedUsers?.filter(user => 
        user.username.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden rounded-xl">
                <DialogHeader className="p-4 border-b">
                    <DialogTitle className="text-center text-base font-bold">Share</DialogTitle>
                </DialogHeader>
                
                <div className="p-4 space-y-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input 
                            placeholder="Search people..." 
                            className="pl-9 h-9 bg-gray-100 border-none rounded-lg focus-visible:ring-1 focus-visible:ring-gray-300"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <ScrollArea className="h-[300px]">
                        <div className="space-y-1">
                            {filteredUsers?.length > 0 ? (
                                filteredUsers.map((user) => (
                                    <div key={user._id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg group">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-10 w-10 border">
                                                <AvatarImage src={user.profilePicture} />
                                                <AvatarFallback>{user.username[0]}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-semibold">{user.username}</span>
                                                <span className="text-xs text-gray-500">{user.username}</span>
                                            </div>
                                        </div>
                                        <Button 
                                            size="sm" 
                                            onClick={() => handleSendToUser(user)}
                                            disabled={sendingId === user._id}
                                            className="bg-[#0095F6] hover:bg-[#1877f2] h-8 rounded-lg font-semibold text-xs px-4"
                                        >
                                            {sendingId === user._id ? <Loader2 className="h-3 w-3 animate-spin" /> : "Send"}
                                        </Button>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-10 text-gray-500 text-sm">
                                    No users found
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>

                <div className="p-4 border-t flex items-center justify-around bg-gray-50">
                    <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={handleCopy}>
                        <div className="w-12 h-12 rounded-full border bg-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                            {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
                        </div>
                        <span className="text-[10px] font-medium">Copy link</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={handleWebShare}>
                        <div className="w-12 h-12 rounded-full border bg-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                            <Share2 className="h-5 w-5" />
                        </div>
                        <span className="text-[10px] font-medium">Share to...</span>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default ShareDialog
