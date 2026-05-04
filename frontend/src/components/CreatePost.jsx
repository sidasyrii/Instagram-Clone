import React, { useRef, useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { readFileAsDataURL } from "@/lib/utils";
import { Loader2, X } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "@/redux/postSlice";
import { Badge } from "./ui/badge";

const CreatePost = ({ open, setOpen }) => {
  const fileRef = useRef();
  const [file, setFile] = useState("");
  const [caption, setCaption] = useState("");
  const [mediaPreview, setMediaPreview] = useState("");
  const [mediaType, setMediaType] = useState("image");
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  
  const { user } = useSelector((store) => store.auth);
  const { posts } = useSelector((store) => store.post);
  const dispatch = useDispatch();

  useEffect(() => {
    if (tagInput.length > 0) {
      const fetchUsers = async () => {
        try {
          const res = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}/api/v1/user/suggested`, { withCredentials: true });
          if (res.data.success) {
            setSuggestedUsers(res.data.users.filter(u => u.username.toLowerCase().includes(tagInput.toLowerCase())));
          }
        } catch (error) {
          console.log(error);
        }
      }
      fetchUsers();
    } else {
      setSuggestedUsers([]);
    }
  }, [tagInput]);

  const fileChangeHandler = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      setMediaType(file.type.startsWith("video") ? "video" : "image");
      const dataUrl = await readFileAsDataURL(file);
      setMediaPreview(dataUrl);
    }
  };

  const addTag = (userToTag) => {
    if (!tags.find(t => t._id === userToTag._id)) {
      setTags([...tags, userToTag]);
    }
    setTagInput("");
    setSuggestedUsers([]);
  };

  const removeTag = (id) => {
    setTags(tags.filter(t => t._id !== id));
  };

  const createPostHandler = async () => {
    const formData = new FormData();
    formData.append("caption", caption);
    if (file) formData.append("image", file);
    formData.append("tags", JSON.stringify(tags.map(t => t._id)));

    try {
      setLoading(true);
      const res = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/api/v1/post/addpost`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setPosts([res.data.post, ...posts]));
        toast.success(res.data.message);
        setOpen(false);
        setFile("");
        setCaption("");
        setMediaPreview("");
        setTags([]);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent onInteractOutside={() => setOpen(false)} className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center font-bold">
          <DialogTitle>Create New Post/Reel</DialogTitle>
          <DialogDescription className="sr-only">Upload media and tag friends.</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-3 ">
          <Avatar>
            <AvatarImage src={user?.profilePicture} alt="img" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="font-semibold text-sm">{user?.username}</h1>
            <span className="text-gray-600 text-xs">{user?.bio}</span>
          </div>
        </div>
        <Textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="focus-visible:ring-transparent border-none"
          placeholder="Write a Caption..."
        />
        
        <div className="relative">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            className="w-full text-sm border-b p-1 focus:outline-none"
            placeholder="Tag friends (@username)"
          />
          {suggestedUsers.length > 0 && (
            <div className="absolute top-full left-0 w-full bg-white shadow-md border rounded-md z-10 max-h-40 overflow-y-auto">
              {suggestedUsers.map(u => (
                <div key={u._id} onClick={() => addTag(u)} className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src={u.profilePicture} />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <span className="text-sm">{u.username}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1">
          {tags.map(t => (
            <Badge key={t._id} variant="secondary" className="flex items-center gap-1">
              {t.username}
              <X className="w-3 h-3 cursor-pointer" onClick={() => removeTag(t._id)} />
            </Badge>
          ))}
        </div>

        {mediaPreview && (
          <div className="w-full h-64 flex items-center justify-center bg-gray-50 rounded-md overflow-hidden">
            {mediaType === 'video' ? (
              <video src={mediaPreview} controls className="h-full w-full object-contain" />
            ) : (
              <img src={mediaPreview} alt="preview" className="h-full w-full object-cover" />
            )}
          </div>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*,video/*"
          className="hidden"
          onChange={fileChangeHandler}
        />
        <Button
          onClick={() => fileRef.current.click()}
          variant="outline"
          className="w-full"
        >
          {mediaPreview ? "Change Media" : "Select Photos/Videos"}
        </Button>
        {mediaPreview &&
          (loading ? (
            <Button disabled className="w-full">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Uploading...
            </Button>
          ) : (
            <Button
              onClick={createPostHandler}
              type="submit"
              className="w-full bg-[#0095F6] hover:bg-[#258bcf]"
            >
              Post
            </Button>
          ))}
      </DialogContent>
    </Dialog>
  );
};

export default CreatePost;
