import React from "react";
import Link from "next/link";
import { base_api_url } from "../config/config";

// Server Component – boleh async
const Category = async ({ titleStyle }) => {
  let categories = [];

  try {
    const res = await fetch(`${base_api_url}/api/category/all`, {
      next: {
        revalidate: 5,
      },
    });

    if (!res.ok) {
      console.error("Failed to fetch categories", res.status);
    } else {
      const data = await res.json();
      categories = data?.categories ?? [];
    }
  } catch (error) {
    console.error("Error fetching categories", error);
  }

  return (
    <div className="w-full flex flex-col gap-y-3.5">
      <div
        className={`text-xl font-bold ${titleStyle} relative before:absolute before:w-1 before:bg-[#c80000] before:h-full before:left-0 pl-3`}
      >
        Category
      </div>
      <div
        className={`flex flex-col justify-start items-start text-sm gap-y-3 ${titleStyle} pt-3`}
      >
        {categories.length > 0 ? (
          categories.map((item, i) => {
            // Kalau API menyediakan slug pakai itu, kalau tidak buat slug sederhana dari nama kategori
            const slug =
              item.slug ||
              String(item.category || "")
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "");

            return (
              <li className="list-none" key={i}>
                <Link href={`/news/category/${slug}`}>
                  {item.category} ({item.count})
                </Link>
              </li>
            );
          })
        ) : (
          <span className="text-xs text-gray-400">
            Category belum tersedia.
          </span>
        )}
      </div>
    </div>
  );
};

export default Category;

