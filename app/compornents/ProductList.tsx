import React from 'react'
import { ProductsType } from '../data';
import Categories from './Categories';
import ProductsCard from './ProductsCard';
import Link from 'next/link';
import Filter from './Filter';

const products:ProductsType = [
    {
        id:1,
        name:"T-shirt white",
        shortDescription:"lorem ipsum in dolor sitr amer concest adipicing elit",
        description:"lorem ipsum in dolor sitr amer concest adipicing elitlorem ipsum in dolor sitr amer concest adipicing elit",
        price:39.9,
        sizes:["s", "m", "l", "xl", "xxl"],
        color:["gray", "purple", "green"],
        images:{
            gray:"/TS1.jpeg",
            purple:"/TS4.jpeg",
            green:"/TS5.jpeg",
        },
    },
    {
        id:2,
        name:"T-shirt ",
        shortDescription:"lorem ipsum in dolor sitr amer concest adipicing elit",
        description:"lorem ipsum in dolor sitr amer concest adipicing elitlorem ipsum in dolor sitr amer concest adipicing elit",
        price:59.9,
        sizes:["s", "m", "l", "xl"],
        color:["gray", "green"],
        images:{
            gray:"/TS3.jpeg",
            green:"/TS2.jpeg",
        },
    },
    {
        id:3,
        name:"T-shirt black",
        shortDescription:"lorem ipsum in dolor sitr amer concest adipicing elit",
        description:"lorem ipsum in dolor sitr amer concest adipicing elitlorem ipsum in dolor sitr amer concest adipicing elit",
        price:69.9,
        sizes:["s", "m", "l"],
        color:["black", "blue", "green"],
        images:{
            black:"/TS4.jpeg",
            blue:"/TS3.jpeg",
            green:"/TS5.jpeg",
        },
    },
    {
        id:4,
        name:"T-shirt polewer",
        shortDescription:"lorem ipsum in dolor sitr amer concest adipicing elit",
        description:"lorem ipsum in dolor sitr amer concest adipicing elitlorem ipsum in dolor sitr amer concest adipicing elit",
        price:39.9,
        sizes:["s", "m", "l"],
        color:["black", "blue", "green"],
        images:{
            black:"/TS2.jpeg",
            blue:"/TS4.jpeg",
            green:"/TS5.jpeg",
        },
    },
    {
        id:5,
        name:"POLEWERS",
        shortDescription:"lorem ipsum in dolor sitr amer concest adipicing elit",
        description:"lorem ipsum in dolor sitr amer concest adipicing elitlorem ipsum in dolor sitr amer concest adipicing elit",
        price:39.9,
        sizes:["s", "m", "l", "xl", "xxl"],
        color:["black", "purple","green"],
        images:{
            black:"/TS7.jpeg",
            purple:"/TS6.jpeg",
            green:"/TS5.jpeg",
        },
    },
    {
        id:6,
        name:"TENIS",
        shortDescription:"lorem ipsum in dolor sitr amer concest adipicing elit",
        description:"lorem ipsum in dolor sitr amer concest adipicing elitlorem ipsum in dolor sitr amer concest adipicing elit",
        price:39.9,
        sizes:["36", "38", "40"],
        color:["gray", "purple", "green"],
        images:{
            gray:"/CH3.jpeg",
            purple:"/CH2.jpeg",
            green:"/CH4.jpeg",
        },
    },
    {
        id:7,
        name:"TENIS",
        shortDescription:"lorem ipsum in dolor sitr amer concest adipicing elit",
        description:"lorem ipsum in dolor sitr amer concest adipicing elitlorem ipsum in dolor sitr amer concest adipicing elit",
        price:39.9,
        sizes:["40", "42", "43"],
        color:["gray", "pink"],
        images:{
            gray:"/CH1.jpeg",
            pink:"/CH2.jpeg",
        },
    },
    {
        id:8,
        name:"PULOVER",
        shortDescription:"lorem ipsum in dolor sitr amer concest adipicing elit",
        description:"lorem ipsum in dolor sitr amer concest adipicing elitlorem ipsum in dolor sitr amer concest adipicing elit",
        price:59.9,
        sizes:["s", "m", "l"],
        color:["blue", "green"],
        images:{
            blue:"/TS6.jpeg",
            green:"/TS7.jpeg",
        },
    },
];

function ProductList({category, params}:{category:string, params:"home" | "ProductsPage"}) {
  return (
    <div className='w-full'>
      <Categories/>
      {params === "ProductsPage" && <Filter/>} 
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12'>
        {products.map((prod) =>{
            return(
                <ProductsCard key={prod.id} prod={prod}/>
            )
        })}
      </div>
      <Link href={category ? `/ProductsPage?category=${category}` : "/ProductsPage"} className='flex justify-end mt-4 underline text-sm text-gray-500'>Vies all products</Link>
    </div>
  )
}

export default ProductList
