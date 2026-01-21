import React from "react";
import LoadingSpinner from "react-spinners-components";
import Marquee from "react-fast-marquee";
import Link from "next/link";

const HeadLines = ({ news }) => {
  const head = [
    {
      title:
        "Indonesia and Korea Deepen Strategic Partnership at 2025 APEC Summit",
    },
    {
      title:
        "Indonesia Eyes Closer Green, Cultural Collaboration with South Korea",
    },
    {
      title:
        "Volleyball Superstar Megawati Continues to Captivate South Korean Fans",
    },
    {
      title: "K-Drama and K-Pop Popularity Boosts Tourism from Indonesia",
    },
    {
      title:
        "Medical Roadshow Highlights Potential for Health Industry Partnership Between Indonesia and Korea",
    },
  ];

  return (
    <div className="bg-white shadow flex flex-wrap">
      <div
        className="flex md:w-[170px] w-full bg-[#084DA3] relative after:absolute 
        after:bg-[#dddddd] after:w-5 after:left-40 after:skew-x-20 
        after:top-0 after-bottom-0 after-z-30"
      >
        <div
          className="md:pl-8 pl-4 w-full py-2 flex justify-start items-center
            gap-x-1"
        >
          <span>
            <LoadingSpinner
              type="Ripple"
              colors={["#800000", "#c80000"]}
              size={"30px"}
            />
          </span>
          <h2
            className="text-white font-semibold
                text-lg"
          >
            뉴스 속보
          </h2>
        </div>
      </div>
      <div className="flex md:w-[calc(100%-170px)] w-full">
        <div className="flex w-full justify-start items-center">
          <Marquee>
            {Object.keys(news).length > 0 &&
              Object.keys(news).map((c, i) => (
                <React.Fragment key={c}>
                  {news[c].length > 0 &&
                    news[c].map((n, j) => (
                      <Link
                        key={n.slug || `${c}-${j}`}
                        className="py-1 inline-block font-semibold hover:text-[#c80000] pr-12 text-sm whitespace-nowrap"
                        href={`/news/${n.slug}`}
                      >
                        {n.title}
                      </Link>
                    ))}
                </React.Fragment>
              ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
};

export default HeadLines;
