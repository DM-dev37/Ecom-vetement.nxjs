"use client"
import { ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import useCartStore from '../stores/cartStores'

function ShoppingCardIcon() {

  const {cart} = useCartStore()

  return (
    <div>
      <Link href="cart" className='relative '>
      <ShoppingCart className='w-5 h-5'/>
      <span className='absolute -top-3 -right-3 bg-amber-300 rounded-full w-4 h-4 flex items-center justify-center text-xs'>{cart.length}</span>
      </Link>
    </div>
  )
}

export default ShoppingCardIcon
