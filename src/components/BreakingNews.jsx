"use client";
import { useEffect, useState } from "react";


export default function BreakingNews() {
  const headlines = [
    "서울 롯데월드몰 ‘겨울 빅세일’ 시작…최대 70% 할인",
    "명동 거리 ‘쇼핑 페스타’ 개최…뷰티 브랜드 최대 반값",
    "홍대 플리마켓 특별 할인…의류·악세사리 저렴한 가격",
    "신세계 백화점 ‘럭셔리 위크’…디자이너 브랜드 최대 40% 할인",
    "에버랜드·롯데월드 겨울 프로모션…입장권 최대 35% 할인"
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % headlines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-4 h-10 bg-white max-w-[90%] mx-auto my-12 items-center px-4 overflow-hidden border">
      <div className="bg-red-500 text-white px-4 h-full flex items-center font-semibold relative whitespace-nowrap">
        Korea Big Sale !
      </div>

      <div className="relative h-full w-full overflow-hidden">
        {headlines.map((item, index) => (
          <div
            key={index}
            className={`
              absolute left-0 top-0 w-full h-full flex items-center transition-all duration-700
              ${index === current ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
            `}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}