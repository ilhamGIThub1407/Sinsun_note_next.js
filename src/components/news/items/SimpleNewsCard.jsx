import React from "react";
import Image from "next/image";
import Link from "next/link";

const SimpleNewsCard = ({ item = {}, type }) => {
  return (
    <div className="group relative">
      <div className="overflow-hidden">
        <div className={`${type ? 'h-[270px] sm:h-[470px]' : 'h-[228px]'} w-full group-hover:scale-[1.1] transition-all duration-1000 relative`}>
          <Image
            src={item.image}
            alt="news image"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>
      <div
        className="w-full h-full block absolute left-0 top-0 invisible
      group-hover:visible bg-white cursor-pointer opacity-5 transition-all
      duration-300"
        
      ></div>
      <div
        className="left-5 absolute bottom-4 flex justify-start items-start flex-col text-white font-semibold
        gap-y-2 [text-shadow:0_0_5px_rgba(0,0,0,0.9)]"
      >
        <div className="px-1.5 py-0.5 rounded-sm text-[13px] bg-[#C72D38]">
          {item.category }
        </div>
        <Link href={`/news/${item.slug}`} className="text-xl">{item.title }</Link>
        <div className="flex gap-x-2 text-sm font-normal text-white [text-shadow:0_0_5px_rgba(0,0,0,0.9)]">
          <span>{item.date}</span>
          <span>{item.writerName }</span>
        </div>
      </div>
    </div>
  );
};

export default SimpleNewsCard;
