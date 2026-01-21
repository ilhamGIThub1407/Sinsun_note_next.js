import React from "react";
import Image from "next/image";
import Link from "next/link";

const NewsCard = ({ item }) => {
  return (
    <div className="bg-white shadow flex gap-x-3 p-4">
      <div className="relative group overflow-hidden shrink-0">
        <div className="group-hover:scale-[1.1] transition-all duration-1000 w-24 h-20 relative">
          {item?.image ? (
            <Image
              className="object-cover"
              src={item.image}
              alt={item?.title || "news image"}
              fill
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-xs text-gray-500">
              No image
            </div>
          )}
          <div
            className="w-full h-full block absolute left-0 top-0 invisible
                group-hover:visible bg-white cursor-pointer opacity-5 transition-all
                duration-300"
          ></div>
        </div>
      </div>
      <div className="flex flex-col gap-y-1.5 flex-1">
        {item?.category && (
          <div className="px-2 py-0.5 rounded-sm text-[11px] bg-[#C72D38] text-white font-semibold inline-flex w-fit">
            {item?.category}
          </div>
        )}
        <Link
          href={`/news/${item?.slug}`}
          className="text-xs font-semibold text-[#333333] hover:text-[#c80000] line-clamp-2"
        >
          {item?.title}
        </Link>
        <div className="flex gap-x-2 text-xs font-normal text-slate-500">
          <span>{item?.date}</span>
          <span>{item?.writerName}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
