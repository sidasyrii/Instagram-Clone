import React, { useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { setAuthUser } from "@/redux/authSlice";

const EditProfile = () => {
  const imageRef = useRef();
  const { user } = useSelector((store) => store.auth);
  const [loading, setloading] = useState(false);
  const [input, setinput] = useState({
    profilePicture: user?.profilePicture,
    bio: user?.bio,
    gender: user?.gender,
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const fileChangerHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setinput({ ...input, profilePicture: file });
    }
  };

  const selectChangeHandler = (value) => {
    setinput({ ...input, gender: value });
  };

  const editProfileHandler = async () => {
    const formData = new FormData();
    formData.append("bio", input.bio);
    formData.append("gender", input.gender);
    if (input.profilePicture) formData.append("profilePicture", input.profilePicture);

    try {
      setloading(true);
      const res = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/api/v1/user/${user?._id}/profile`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        const updatedUserData = {
          ...user,
          bio: res.data.user?.bio,
          profilePicture: res.data.user?.profilePicture,
          gender: res.data.user?.gender,
        };
        dispatch(setAuthUser(updatedUserData));
        navigate(`/profile/${user?._id}`);
        toast.success(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 sm:p-10">
          <h1 className="text-2xl font-bold mb-8">Edit profile</h1>
          
          <div className="flex flex-col gap-10">
            {/* Profile Picture Section */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                  <AvatarImage src={user?.profilePicture} alt={user?.username} />
                  <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                    {user?.username?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="font-bold text-base">{user?.username}</h2>
                  <p className="text-gray-500 text-sm">{user?.username}</p>
                </div>
              </div>
              <input
                ref={imageRef}
                onChange={fileChangerHandler}
                type="file"
                className="hidden"
              />
              <Button
                onClick={() => imageRef.current.click()}
                className="bg-[#0095f6] hover:bg-[#1877f2] h-9 px-4 rounded-lg text-sm font-semibold transition-all active:scale-95"
              >
                Change photo
              </Button>
            </div>

            {/* Bio Section */}
            <div className="space-y-3">
              <label className="text-base font-bold">Bio</label>
              <Textarea
                value={input.bio}
                onChange={(e) => setinput({ ...input, bio: e.target.value })}
                placeholder="Tell us about yourself..."
                className="min-h-[120px] focus-visible:ring-1 focus-visible:ring-indigo-500 rounded-xl border-gray-200 resize-none p-4"
              />
              <p className="text-xs text-gray-400 text-right">{input.bio?.length || 0} / 150</p>
            </div>

            {/* Gender Section */}
            <div className="space-y-3">
              <label className="text-base font-bold">Gender</label>
              <Select
                defaultValue={input.gender}
                onValueChange={selectChangeHandler}
              >
                <SelectTrigger className="w-full h-12 rounded-xl border-gray-200 focus:ring-1 focus:ring-indigo-500">
                  <SelectValue placeholder="Prefer not to say" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectGroup>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other / Prefer not to say</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-400">This won't be part of your public profile.</p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4 border-t border-gray-100">
              <Button
                onClick={editProfileHandler}
                disabled={loading}
                className="bg-[#0095f6] hover:bg-[#1877f2] h-11 px-8 rounded-lg text-base font-bold transition-all active:scale-95 shadow-md shadow-blue-100"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Submit"
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
