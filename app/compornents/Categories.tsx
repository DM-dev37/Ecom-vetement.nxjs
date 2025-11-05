"use client"
import { Briefcase, Footprints, Glasses, Hand, Shirt, ShoppingCart, Venus } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react'

const category=[
    {
        id:1,
        name:"All",
        icon:ShoppingCart,
        slug:"all",
    },
    {
        id:2,
        name:"T-shirt",
        icon: Shirt,
        slug:"t-shirt",
    },
    {
        id:3,
        name:"Shoes",
        icon:Footprints,
        slug:"all",
    },
    {
        id:4,
        name:"Accessories",
        icon:Glasses,
        slug:"accessories",
    },
    {
        id:5,
        name:"Bag",
        icon:Briefcase,
        slug:"bag",
    },
    {
        id:6,
        name:"Dresses",
        icon:Venus,
        slug:"dresses",
    },
    {
        id:7,
        name:"Jackets",
        icon:Shirt,
        slug:"jacket",
    },
    {
        id:8,
        name:"Gloves",
        icon:Hand,
        slug:"Gloves",
    },
];

function Categories() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const selectedCategory = searchParams.get("category");

    const handelchange = (value:string | null) => {
        const params = new URLSearchParams(searchParams);
        params.set("category", value || "all");
        router.push(`${pathname}?${params.toString()}`,{scroll: false});
    }
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 bg-gray-300 p-3 mb-4 text-sm rounded-md'>
      {category.map((categ) =>(
        <div key={categ.id} className={`flex items-center justify-center rounded-md gap-2 cursor-pointer px-2 py-1 ${categ.slug === selectedCategory? "bg-white" : "text-gray"}`} onClick={()=>handelchange(categ.slug)}>
            {categ.name}
        </div>
      ))}
    </div>
  )
}

export default Categories
