import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Bookmark, MessageCircle, MoreHorizontal, Send, Heart as HeartIcon, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import CommentDialog from "./CommentDialog";
import ShareDialog from "./ShareDialog";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { setPosts, setSelectedPost } from "@/redux/postSlice";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Separator } from "./ui/separator";

const Post = ({ post }) => {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const { posts } = useSelector((store) => store.post);
  const [liked, setLiked] = useState(post.likes.includes(user?._id) || false);
  const [postLike, setPostLike] = useState(post.likes.length);
  const [comment, setComment] = useState(post.comments);
  const dispatch = useDispatch();

  // Pending action states
  const [isLiking, setIsLiking] = useState(false);
  const [isBookmarking, setIsBookmarking] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isArchiving, setIsArchiving] = useState(false);

  const changeEventHandler = (e) => {
    const inputText = e.target.value;
    if (inputText.trim()) {
      setText(inputText);
    } else {
      setText("");
    }
  };

  const commentHandler = async () => {
    if (!text.trim() || isCommenting) return;
    setIsCommenting(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/api/v1/post/${post._id}/comment`,
        { text },
        { withCredentials: true }
      );
      if (res.data.success) {
        const updatedCommentData = [...comment, res.data.comment];
        setComment(updatedCommentData);
        const updatedPostData = posts.map((p) =>
          p._id == post._id
            ? {
                ...post,
                comments: updatedCommentData,
              }
            : p
        );
        dispatch(setPosts(updatedPostData));
        toast.success(res.data.message);
        setText("");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Comment failed");
    } finally {
      setIsCommenting(false);
    }
  };

  const likeOrDislikeHandler = async () => {
    if (isLiking) return;
    setIsLiking(true);
    try {
      const action = liked ? "dislike" : "like";
      const res = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/api/v1/post/${post._id}/${action}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        const updatedLikes = liked ? postLike - 1 : postLike + 1;
        setPostLike(updatedLikes);
        setLiked(!liked);
        const updatedPostData = posts.map((p) =>
          p._id == post._id
            ? {
                ...post,
                likes: liked
                  ? p.likes.filter((id) => id != user._id)
                  : [...p.likes, user._id],
              }
            : p
        );
        dispatch(setPosts(updatedPostData));
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Action failed");
    } finally {
      setIsLiking(false);
    }
  };

  const archivePostHandler = async () => {
    if (isArchiving) return;
    setIsArchiving(true);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/api/v1/post/${post?._id}/archive`,
        { withCredentials: true }
      );
      if (res.data.success) {
        const updatedPostData = posts.map((p) =>
          p._id === post._id ? { ...p, isArchived: !p.isArchived } : p
        );
        const filteredPostData = updatedPostData.filter(p => !p.isArchived || window.location.pathname === '/archives');
        dispatch(setPosts(filteredPostData));
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Archive failed");
    } finally {
      setIsArchiving(false);
    }
  };

  const deletePostHandler = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/api/v1/post/delete/${post?._id}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        const updatedPostData = posts.filter(
          (postItem) => postItem?._id != post?._id
        );
        dispatch(setPosts(updatedPostData));
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    } finally {
      setIsDeleting(false);
    }
  };

  const [isBookmarked, setIsBookmarked] = useState(user?.bookmarks?.includes(post?._id) || false);

  const bookmarkHandler = async () => {
    if (isBookmarking) return;
    setIsBookmarking(true);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/api/v1/post/${post?._id}/bookmark`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setIsBookmarked(!isBookmarked);
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Bookmark failed");
    } finally {
      setIsBookmarking(false);
    }
  };

  return (
    <Card className="my-0 sm:my-8 w-full sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto border-none sm:border border-gray-200 sm:rounded-xl overflow-hidden shadow-none sm:shadow-sm bg-white">
      <CardHeader className="flex flex-row items-center justify-between p-3 space-y-0">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8 border">
            <AvatarImage src={post.author?.profilePicture} alt="post_image" />
            <AvatarFallback className="text-[10px]">U</AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-2">
             <span className="font-bold text-sm">{post.author?.username}</span>
             {user?._id === post.author?._id && <Badge variant="secondary" className="text-[10px] h-4">Author</Badge>}
          </div>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <MoreHorizontal className="cursor-pointer hover:text-gray-500 transition-colors" />
          </DialogTrigger>
          <DialogContent className="flex flex-col items-center text-sm text-center p-0 gap-0 overflow-hidden rounded-xl">
            <DialogTitle className="sr-only">Post Options</DialogTitle>
            <DialogDescription className="sr-only">Manage your post settings</DialogDescription>
            {post?.author?._id !== user?._id && (
              <Button
                variant="ghost"
                className="cursor-pointer w-full text-[#ED4956] font-bold py-4 rounded-none border-b"
              >
                Unfollow
              </Button>
            )}
            <Button variant="ghost" className="cursor-pointer w-full py-4 rounded-none border-b">
              Add to favorites
            </Button>
            {user && user?._id === post?.author?._id && (
              <>
                <Button
                    onClick={archivePostHandler}
                    disabled={isArchiving}
                    variant="ghost"
                    className="cursor-pointer w-full text-blue-600 font-bold py-4 rounded-none border-b"
                >
                    {isArchiving ? <Loader2 className="h-4 w-4 animate-spin" /> : (post.isArchived ? "Unarchive" : "Archive")}
                </Button>
                <Button
                    onClick={deletePostHandler}
                    disabled={isDeleting}
                    variant="ghost"
                    className="cursor-pointer w-full text-red-500 font-bold py-4 rounded-none border-b"
                >
                    {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete"}
                </Button>
              </>
            )}
            <DialogTrigger asChild>
                <Button variant="ghost" className="cursor-pointer w-full py-4 rounded-none">
                    Cancel
                </Button>
            </DialogTrigger>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="p-0 select-none relative group">
        {post.type === 'video' ? (
          <video
            className="w-full h-auto max-h-[700px] object-cover bg-black"
            src={post.video}
            controls
            autoPlay={window.location.pathname === '/reels'}
            muted
            loop
          />
        ) : (
          <img
            className="w-full h-auto max-h-[700px] object-cover"
            src={post.image}
            alt="post_img"
          />
        )}
        
        {post.tags?.length > 0 && (
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {post.tags.map((taggedUser) => (
              <Badge key={taggedUser._id} className="bg-black/60 text-white hover:bg-black/80 backdrop-blur-sm border-none text-[10px]">
                @{taggedUser.username}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-col items-start p-3 gap-3">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <div className="relative">
                {liked ? (
                <FaHeart
                    onClick={likeOrDislikeHandler}
                    size={"24px"}
                    className={`cursor-pointer text-red-600 transition-transform active:scale-90 ${isLiking ? 'opacity-50' : ''}`}
                />
                ) : (
                <FaRegHeart
                    onClick={likeOrDislikeHandler}
                    size={"24px"}
                    className={`cursor-pointer hover:text-gray-500 transition-all active:scale-90 ${isLiking ? 'opacity-50' : ''}`}
                />
                )}
                {isLiking && <Loader2 className="h-3 w-3 animate-spin absolute top-1.5 left-1.5 text-gray-400" />}
            </div>

            <MessageCircle
              onClick={() => {
                dispatch(setSelectedPost(post));
                setOpen(true);
              }}
              size={"24px"}
              className="cursor-pointer hover:text-gray-500 transition-all active:scale-90"
            />
            <Send 
                onClick={() => setShareOpen(true)}
                size={"24px"} 
                className="cursor-pointer hover:text-gray-500 transition-all active:scale-90" 
            />
          </div>
          <div className="relative">
            <Bookmark
                onClick={bookmarkHandler}
                size={"24px"}
                className={`cursor-pointer hover:text-gray-500 transition-all active:scale-90 ${isBookmarked ? 'fill-black' : ''} ${isBookmarking ? 'opacity-50' : ''}`}
            />
            {isBookmarking && <Loader2 className="h-3 w-3 animate-spin absolute top-1.5 left-1.5 text-gray-400" />}
          </div>
        </div>
        
        <span className="font-bold text-sm block">{postLike} likes</span>
        
        <div className="text-sm">
          <span className="font-bold mr-2">{post.author.username}</span>
          <span className="text-gray-800">{post.caption}</span>
        </div>
        
        {comment.length > 0 && (
          <span
            onClick={() => {
                dispatch(setSelectedPost(post));
                setOpen(true);
            }}
            className="text-sm text-gray-500 cursor-pointer hover:text-gray-700 transition-colors"
          >
            View all {comment.length} comments
          </span>
        )}

        <div className="flex items-center justify-between w-full mt-1 border-t pt-3">
          <input
            type="text"
            value={text}
            onChange={changeEventHandler}
            placeholder="Add a comment..."
            disabled={isCommenting}
            className="outline-none text-sm w-full bg-transparent placeholder:text-gray-400 disabled:opacity-50"
          />
          {text && (
            <span 
                onClick={commentHandler} 
                className="text-[#0095F6] font-bold text-sm cursor-pointer hover:text-[#1877f2] transition-colors ml-2 min-w-[32px] flex justify-center"
            >
              {isCommenting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Post"}
            </span>
          )}
        </div>
      </CardFooter>
      <CommentDialog open={open} setOpen={setOpen} />
      <ShareDialog open={shareOpen} setOpen={setShareOpen} post={post} />
    </Card>
  );
};

export default Post;
