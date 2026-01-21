import React from "react";
import Title from "../Title";
import SimpleDetailsNewCard from "./items/SimpleDetailsNewCard";
import { base_api_url } from "../../config/config";

const PopularNews = async({ type, news, new: newProp }) => {

  const res = await fetch(`${base_api_url}/api/popular/news`, {
        next: {
            revalidate: 1
        }
    })
    const { popularNews } = await res.json()

  const data = news || newProp || popularNews

  return (
    <div className="w-full pb-8 mt-5">
      <div className="flex flex-col w-full gap-y-3.5">
        <Title title={type} />
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-3 
            sm:gap-3 lg:gap-x-3"
        >
          {data?.map((item, i) => {
            if (i < 4) {
              return (
                <SimpleDetailsNewCard
                  news={item}
                  type={type}
                  item={item}
                  key={i}
                  height={230}
                />
              );
            }
            return null
          })}
        </div>
      </div>
    </div>
  );
};

export default PopularNews;
