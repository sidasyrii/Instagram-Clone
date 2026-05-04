import React from "react";
import Feed from "./Feed";
import { Outlet } from "react-router-dom";
import RightSidebar from "./RightSidebar";
import Stories from "./Stories";
import useGetAllPosts from "@/hooks/useGetAllPosts";
import useGetSuggestedUser from "@/hooks/useGetSuggestedUser";

const Home = () => {
  useGetAllPosts();
  useGetSuggestedUser();
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-2xl">
        <Stories />
        <Feed />
        <Outlet />
      </div>
      <div className='hidden xl:block ml-10'>
        <RightSidebar />
      </div>
    </div>
  );
};

export default Home;
