import React from "react";
import { Outlet } from "react-router-dom";
import LeftSidebar from "./LeftSidebar";
import MobileTopBar from "./MobileTopBar";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-white">
      <MobileTopBar />
      <LeftSidebar />
      <div className="flex-1 pt-14 pb-14 md:pt-0 md:pb-0 md:ml-16 lg:ml-[16%]">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
