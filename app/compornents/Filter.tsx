"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

    const handelFilter = (value:string ) => {
        const params = new URLSearchParams(searchParams);
        params.set("sort", value);
        router.push(`${pathname}?${params.toString()}`,{scroll: false}); 
    }

  return (
    <div className="flex items-center justify-end gap-2 text-sm text-gray-400 my-6">
      <span>Sort by:</span>
      <select
        id="sort"
        name="sort"
        className="bg-gray-600 ring ring-gray-500 shadow-md p-1 rounded-md"
        onChange={(e) => handelFilter(e.target.value)}
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  );
}

export default Filter;
