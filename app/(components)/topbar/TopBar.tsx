"use client";

import React from "react";
import Logo from "./Logo";
import ProfileAvatar from "./ProfileAvatar";
import NotificationBtn from "./NotificationBtn";
import MessageBtn from "./MessageBtn";
import MoneyPopBtn from "./MoneyPopBtn";
import PageMenu from "../menu/MenuPage";
import { useSetupStore } from "@/app/lib/store/useSetupStore";


const TopBar = () => {

const { isClient } = useSetupStore();

  return (
    <div className="bg-black w-full flex justify-between items-center  px-6">
      <div className="flex items-center gap-4">
        <div className="flex">
          <Logo />
          <small className="text-gray-100 ml-[-8px] italic select-none">
            {isClient ? "Client" :"Freelancer"}
          </small>
        </div>
        {/* <Search/> */}
        <PageMenu />
      </div>

      <div className="flex gap-6 items-center">
        <div className=" flex gap-3 items-center">
          <MessageBtn />
          <NotificationBtn />
        </div>
        <div className="flex gap-3 items-center">
          <MoneyPopBtn />

          {/* <div className="flex items-center select-none gap-2 bg-gray-800 p-2 px-2 pl-3 rounded-full">
            <ChevronDown size={20} color="#999" />
            <div className="text-white text-[16px] flex flex-col cursor-pointer">
              <span className="font-bold ">Abdullah</span>
              <small className="mt-[-8px] text-gray-400">Freelancer</small>
            </div>
            <ProfileAvatar />
          </div> */}

          <ProfileAvatar />
        </div>
      </div>
    </div>
  );
};

export default TopBar;
