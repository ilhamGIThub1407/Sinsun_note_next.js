import React from "react";
import moment from "moment";
import { FaYoutube } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { RiKakaoTalkFill } from "react-icons/ri";
import bg_header from "../../assets/header-bg-fit1.jpg";
import Image from "next/image";
import Header_Category from "./Header_Category";

const Header = () => {
  return (
    <div>
      <div
        className="px-5 lg:px-20 flex justify-between items-center h-16 bg-[#333333]
         text-[#cccccc]"
      >
        <span className="text-[15px] font-large">
          {moment().format("LLLL")}
        </span>
        <div className="flex gap-x-[3px]">
          <a
            className="w-[37px] h-[35px] text-white flex justify-center items-center bg-[#ffffff2b]"
            href=""
          >
            <FaYoutube />
          </a>
          <a
            className="w-[37px] h-[35px] text-white flex justify-center items-center bg-[#ffffff2b]"
            href=""
          >
            <AiFillInstagram />
          </a>
          <a
            className="w-[37px] h-[35px] text-white flex justify-center items-center bg-[#ffffff2b]"
            href=""
          >
            <RiKakaoTalkFill />
          </a>
        </div>
      </div>
      <div
        className="w-full"
        style={{
          backgroundImage: `url(${bg_header.src})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center top",
          width: "100%",
          height: "230px",
        }}
      >
        <div className="px-8 py-14">
          <div className="flex justify-center items-center flex-wrap">
            <div className="hidden md:block md:w-8/12" />
            <div className="w-full md:w-4/12 flex flex-col items-end justify-center pr-4 md:pr-12 space-y-2">
              <img
                src="/sinsun_note_logo.png"
                alt="sinsun note logo"
                className="w-20 md:w-[110px] lg:w-[130px]"
              />
              <h2 className="text-white md:text-3xl text-2xl font-semibold mb-0 text-right">
                SINSUN NOTE
              </h2>
            </div>
          </div>
        </div>
      </div>
      <Header_Category />
    </div>
  );
};

export default Header;
