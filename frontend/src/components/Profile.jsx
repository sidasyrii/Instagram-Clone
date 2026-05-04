import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Link, useParams } from "react-router-dom";
import useGetUserProfile from "@/hooks/useGetUserProfile";
import { useSelector } from "react-redux";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { AtSign } from "lucide-react";
import axios from "axios";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Heart, MessageCircle, Grid, PlaySquare, Bookmark, Contact2 } from "lucide-react";

const Profile = () => {
  const params = useParams();
  const userId = params.id;
  useGetUserProfile(userId);
  const { userProfile, user } = useSelector((store) => store.auth);
  const isLoggedInUserProfile = user?._id === userProfile?._id;
  const isFollowing = user?.following.includes(userProfile?._id);

  const followHandler = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/user/followorunfollow/${userProfile?._id}`, {}, { withCredentials: true });
      if (res.data.success) {
        window.location.reload();
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-12 md:gap-24">
          <section className="flex-shrink-0">
            <Avatar className="h-20 w-20 sm:h-32 sm:w-32 md:h-40 md:w-40 border-2 border-gray-100">
              <AvatarImage src={userProfile?.profilePicture} alt="profile" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </section>
          
          <section className="flex-1 flex flex-col gap-4 sm:gap-6 w-full text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 justify-center sm:justify-start">
              <h2 className="text-xl font-light sm:text-2xl">{userProfile?.username}</h2>
              <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
                {isLoggedInUserProfile ? (
                  <>
                    <Link to="/account/edit">
                      <Button variant="secondary" className="h-8 text-sm font-semibold px-4">Edit profile</Button>
                    </Link>
                    <Link to="/archives">
                      <Button variant="secondary" className="h-8 text-sm font-semibold px-4">View archive</Button>
                    </Link>
                  </>
                ) : isFollowing ? (
                  <>
                    <Button onClick={followHandler} variant="secondary" className="h-8 text-sm font-semibold px-4">Unfollow</Button>
                    <Button variant="secondary" className="h-8 text-sm font-semibold px-4">Message</Button>
                  </>
                ) : (
                  <Button onClick={followHandler} className="bg-[#0095f6] hover:bg-[#1877f2] h-8 text-sm font-semibold px-6 text-white">Follow</Button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-6 sm:gap-10 border-y sm:border-none py-3 sm:py-0">
              <p className="text-sm sm:text-base text-center sm:text-left flex-1 sm:flex-none">
                <span className="font-semibold block sm:inline">{userProfile?.posts.length}</span> posts
              </p>
              <p className="text-sm sm:text-base text-center sm:text-left flex-1 sm:flex-none">
                <span className="font-semibold block sm:inline">{userProfile?.followers.length}</span> followers
              </p>
              <p className="text-sm sm:text-base text-center sm:text-left flex-1 sm:flex-none">
                <span className="font-semibold block sm:inline">{userProfile?.following.length}</span> following
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-semibold text-sm sm:text-base">{userProfile?.username}</span>
              <p className="text-sm sm:text-base whitespace-pre-wrap">{userProfile?.bio || "No bio yet."}</p>
              {userProfile?.username && (
                <Badge variant="secondary" className="w-fit mx-auto sm:mx-0 mt-2 text-[11px] font-normal">
                  <AtSign className="w-3 h-3 mr-1" />
                  {userProfile.username}
                </Badge>
              )}
            </div>
          </section>
        </div>

        <div className="border-t border-gray-300">
          <Tabs defaultValue="posts" className="w-full">
            <TabsList className="w-full justify-center bg-transparent gap-8 sm:gap-16 h-auto p-0">
              <TabsTrigger value="posts" className="data-[state=active]:border-t data-[state=active]:border-black rounded-none border-t border-transparent bg-transparent py-4 text-xs font-semibold tracking-widest uppercase text-gray-400 data-[state=active]:text-black flex items-center gap-2">
                <Grid size={16} /> <span className="hidden sm:inline">POSTS</span>
              </TabsTrigger>
              <TabsTrigger value="reels" className="data-[state=active]:border-t data-[state=active]:border-black rounded-none border-t border-transparent bg-transparent py-4 text-xs font-semibold tracking-widest uppercase text-gray-400 data-[state=active]:text-black flex items-center gap-2">
                <PlaySquare size={16} /> <span className="hidden sm:inline">REELS</span>
              </TabsTrigger>
              <TabsTrigger value="saved" className="data-[state=active]:border-t data-[state=active]:border-black rounded-none border-t border-transparent bg-transparent py-4 text-xs font-semibold tracking-widest uppercase text-gray-400 data-[state=active]:text-black flex items-center gap-2">
                <Bookmark size={16} /> <span className="hidden sm:inline">SAVED</span>
              </TabsTrigger>
              <TabsTrigger value="tagged" className="data-[state=active]:border-t data-[state=active]:border-black rounded-none border-t border-transparent bg-transparent py-4 text-xs font-semibold tracking-widest uppercase text-gray-400 data-[state=active]:text-black flex items-center gap-2">
                <Contact2 size={16} /> <span className="hidden sm:inline">TAGGED</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="posts" className="mt-4">
              <div className="grid grid-cols-3 gap-1 md:gap-6">
                {userProfile?.posts?.map((post) => (
                  <ProfilePostCard key={post?._id} post={post} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="reels" className="mt-4">
              <div className="grid grid-cols-3 gap-1 md:gap-6">
                {userProfile?.posts?.filter(p => p.type === 'video').map((post) => (
                  <ProfilePostCard key={post?._id} post={post} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="saved" className="mt-4">
              <div className="grid grid-cols-3 gap-1 md:gap-6">
                {userProfile?.bookmarks?.map((post) => (
                  <ProfilePostCard key={post?._id} post={post} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

const ProfilePostCard = ({ post }) => (
  <div className="relative group cursor-pointer aspect-square bg-gray-100 overflow-hidden">
    {post?.type === 'video' ? (
      <video src={post?.video} className="w-full h-full object-cover" />
    ) : (
      <img src={post?.image} alt="post" className="w-full h-full object-cover" />
    )}
    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
      <div className="flex items-center text-white space-x-6">
        <div className="flex items-center gap-2">
          <Heart fill="white" size={20} /> <span className="font-bold">{post?.likes.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <MessageCircle fill="white" size={20} /> <span className="font-bold">{post?.comments.length}</span>
        </div>
      </div>
    </div>
  </div>
);

export default Profile;
