"use client"
import React, { useState } from "react";
import { ProductType } from "../data";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import useCartStore from "../stores/cartStores";
import { toast } from "react-toastify";


function ProductsCard({ prod }: { prod: ProductType }) {

    const [ProductTypes, setProductTypes] = useState({
        size:prod.sizes[0],
        color:prod.color[0] 
    })

    const {addToCart} = useCartStore()

    const handleAddToCart = ()=>{
      addToCart({
        ...prod,
        quantity:1,
        selectedSize:ProductTypes.size,
        selectedColor:ProductTypes.color,
      })
      toast.success("product added to cart")
    };

    const handelProductType = ({
        type,
        value,
    }:{
        type:"size" | "color";
        value:string;
    }) =>{
        setProductTypes((prev) =>({
            ...prev,
            [type]: value,
        }));
    };

  return (
    <div className="shadow-lg rounded-lg overflow-hidden">
      {/* IMAGE */}
      <Link href={`/products/${prod.id}`}>
        <div className="relative aspect-[2/3]">
          <Image
            src={prod.images[ProductTypes.color]}
            alt={prod.name}
            fill
            className="object-cover hover:scale-105 transition-all duration-300"
          />
        </div>
      </Link>

      {/* PRODUCT DETAIL */}
      <div className="flex flex-col gap-4 p-4">
        <h2 className="font-medium">{prod.name}</h2>
        <p className="text-sm text-gray-500">{prod.shortDescription}</p>

        {/* PRODUCT TYPE */}
        <div className="flex items-center gap-4 text-xs">
          {/* SIZES */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Size</span>
            <select
              id="size"
              name="size"
              className="ring ring-gray-300 rounded-md px-2 py-1 bg-gray-600 text-white"
              onChange={(e) => handelProductType({type:"size", value: e.target.value})}
            >
              {prod.sizes.map((size) => (
                <option key={size} value={size}>
                  {size.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* COLORS */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Color</span>
            <div className="flex items-center gap-2">
              {prod.color.map((color) => (
                <div key={color} className={`p-1 rounded-full cursor-pointer ${ProductTypes.color === color? "border-gray-400" : "border-gray-200"}`} onClick={() => handelProductType({type:"color", value:color})}>
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PRICE AND ADD TO CART */}
        <div className="flex items-center justify-between">
          <p className="font-medium">${prod.price.toFixed(2)}</p>
          <button onClick={handleAddToCart} className="ring ring-gray-300 shadow-lg rounded-md px-2 py-1 text-sm cursor-pointer hover:text-white hover:bg-black transition-all duration-300 flex items-center gap-3">
            <ShoppingCart className="w-4 h-4" /> Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductsCard;
