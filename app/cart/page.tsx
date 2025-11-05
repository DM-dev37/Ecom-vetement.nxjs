"use client"
import React, { useState } from 'react'
import { CartItemsType, shippingFormInputs } from '../data'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight, Trash2 } from 'lucide-react'
import ShippingForm from '../compornents/ShippingForm'
import PaymentForm from '../compornents/PaymentForm'
import Image from 'next/image'
import useCartStore from '../stores/cartStores'

const steps = [
  { id: 1, title: "Shopping cart" },
  { id: 2, title: "Shipping Address" },
  { id: 3, title: "Payment Method" },
]

// const cartItems: CartItemsType[] = [
//   {
//     id: 1,
//     name: "T-shirt white",
//     shortDescription: "lorem ipsum in dolor sitr amer concest adipicing elit",
//     description:
//       "lorem ipsum in dolor sitr amer concest adipicing elit lorem ipsum in dolor sitr amer concest adipicing elit",
//     price: 39.9,
//     sizes: ["s", "m", "l", "xl", "xxl"],
//     color: ["gray", "purple", "green"],
//     images: {
//       gray: "/TS1.jpeg",
//       purple: "/TS4.jpeg",
//       green: "/TS5.jpeg",
//     },
//     quantity: 1,
//     selectedSize: "m",
//     selectedColor: "gray",
  


//   },
//   {
//     id: 2,
//     name: "T-shirt",
//     shortDescription: "lorem ipsum in dolor sitr amer concest adipicing elit",
//     description:
//       "lorem ipsum in dolor sitr amer concest adipicing elit lorem ipsum in dolor sitr amer concest adipicing elit",
//     price: 59.9,
//     sizes: ["s", "m", "l", "xl"],
//     color: ["gray", "green"],
//     images: {
//       gray: "/TS3.jpeg",
//       green: "/TS2.jpeg",
//     },
//     quantity: 1,
//     selectedSize: "l",
//     selectedColor: "green",
//   },
//   {
//     id: 3,
//     name: "T-shirt black",
//     shortDescription: "lorem ipsum in dolor sitr amer concest adipicing elit",
//     description:
//       "lorem ipsum in dolor sitr amer concest adipicing elit lorem ipsum in dolor sitr amer concest adipicing elit",
//     price: 69.9,
//     sizes: ["s", "m", "l"],
//     color: ["black", "blue", "green"],
//     images: {
//       black: "/TS4.jpeg",
//       blue: "/TS3.jpeg",
//       green: "/TS5.jpeg",
//     },
//     quantity: 1,
//     selectedSize: "m",
//     selectedColor: "green",
//   },
// ]

function Page() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const activeStep = parseInt(searchParams.get("step") || "1")

  const [shippingForm, setShippinForm] = useState<shippingFormInputs>()
  const {cart, removeFromCart} = useCartStore();

  return (
    <div className="flex flex-col gap-8 items-center justify-center mt-12">
      {/* TITLE */}
      <h2 className="text-2xl font-medium">Your shopping cart</h2>

      {/* STEPS */}
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`flex items-center gap-2 border-b-2 pb-4 cursor-pointer ${
              step.id === activeStep ? "border-gray-800" : "border-gray-200"
            }`}
          >
            <div
              className={`p-2 text-white flex items-center rounded-full justify-center w-4 h-4 ${
                step.id === activeStep ? "bg-gray-800" : "bg-gray-400"
              }`}
            >
              {step.id}
            </div>
            <p
              className={`text-sm font-medium ${
                step.id === activeStep ? "text-gray-800" : "text-gray-400"
              }`}
            >
              {step.title}
            </p>
          </div>
        ))}
      </div>

      {/* STEPS AND DETAILS */}
      <div className="w-full flex flex-col lg:flex-row gap-16">
        {/* STEPS */}
        <div className="w-full lg:w-3/5 shadow-xl rounded-xl border border-gray-200 p-8 flex flex-col gap-8">
          {activeStep === 1 ? (
            // SINGLE CARD ITEMS
            cart.map((items) => 
            (<div className='flex items-center justify-between' key={items.id}> 
            {/* IMAGE AND DETAIL */}
              <div className='flex gap-8'>
                <div className='relative w-22 h-22 bg-gray-50 rounded-lg overflow-hidden'> 
                  <Image src={items.images [items.selectedColor]} alt={items.name} fill className='object-contain'/>
                </div>
                {/* ITEMS DETAILS */}
                <div className='flex flex-col justify-between'>
                  <div className='flex flex-col gap-1'>
                     <p className='text-sm font-medium'>{items.name}</p>  
                     <p className='text-xs text-gray-500'>Quantity:{items.quantity}</p>  
                     <p className='text-xs text-gray-500'>Size:{items.selectedSize}</p>  
                     <p className='text-xs text-gray-500'>Color{items.selectedColor}</p>  
                  </div>
                  <p className='font-medium'>${items.price.toFixed(2)}</p>
                </div>
              </div>
            {/* DELETE BUTTON */}
            <button onClick={()=> removeFromCart(items  )} className='w-8 h-8 rounded-full bg-red-100 text-red-400 hover:bg-red-200 transition-all duration-300 flex items-center justify-center cursor-pointer'> 
              <Trash2 className='w-3 h-3'/>
            </button>
            </div> ))
          ) : activeStep === 2? <ShippingForm setShippingForm={setShippinForm}/> : activeStep === 3 && shippingForm ? <PaymentForm/> : <p className='text-sm text-gray-500'>please fill in the shipping form to continue.</p>}
        </div>  

        {/* DETAILS */}
        <div className="w-full lg:w-2/5 shadow-xl rounded-xl border border-gray-200 p-8 flex flex-col gap-8 h-max">
          <h2 className="text-sm text-gray-500 font-semibold">Cart details</h2>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between">
              <p className="text-gray-500">Subtotal</p>
              <p className="text-sm font-medium">
                $
                {cart
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="text-gray-500">Discount (-10)</p>
              <p className="text-sm font-medium">$10</p>
            </div>
            <div className="flex justify-between">
              <p className="text-gray-500">Shipping fee</p>
              <p className="text-sm font-medium">$10</p>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between">
              <p className="text-gray-800 font-semibold">Total</p>
              <p className="text-sm font-medium">
                $  
                {cart
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
          </div>

          {activeStep === 1 && (
            <button
              className="text-white bg-gray-700 rounded-md py-2 w-full cursor-pointer flex items-center justify-center gap-2 hover:bg-gray-900 transition-all duration-300"
              onClick={() =>
                router.push("/cart?step=2", { scroll: false })
              }
            >
              Continue
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Page
