import React from "react";
import Image from "next/image";
import Link from "next/link";
import Category from "./Category";
import { FaYoutube } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { RiKakaoTalkFill } from "react-icons/ri";
import Gallery from "./news/Gallery";
import RecentNewsFooter from "./news/RecentNewsFooter";

const Footer = () => {
  return (
    <div className="w-full">
      <div className="bg-[#333333]">
        <div className="px-4 md:px-8 py-10 w-full gap-12 grid lg:grid-cols-4 grid-cols-1">
          <div className="w-full">
            <div className="w-full flex flex-col gap-y-3.5">
              <img
                src="/sinsun_note_logo.png"
                alt="sinsun note logo"
                className="w-20 md:w-[110px] lg:w-[130px]"
              />
              <h2 className="text-slate-300">
                Sinsun Note is a modern news platform designed to deliver
                information quickly, clearly, and reliably, helping readers
                understand the core of every story without confusion in today’s
                fast-moving stream of information. Built on research inspired by
                the clean, minimalist, and intuitive style of Korean media,
                Sinsun Note offers a fast and seamless reading experience across
                all devices, whether on mobile or desktop.
              </h2>
            </div>
          </div>
          <Gallery />
          <div className="w-full flex flex-col gap-y-3.5">
            <Category categories={[]} titleStyle="text-white" />
          </div>
          <RecentNewsFooter />
        </div>
      </div>
      <div className="bg-[#262323]">
        <div className="px-4 md:px-8 py-5 flex flex-col md:flex-row gap-3 justify-between items-center">
          <div className="flex gap-y-2 text-gray-400 justify-start items-center">
            <span>© 2025</span>
            <Link href={"#"}>SINSUN NOTE</Link>
          </div>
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
      </div>
    </div>
  );
};

export default Footer;
