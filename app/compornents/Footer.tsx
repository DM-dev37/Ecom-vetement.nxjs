import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Footer() {
  return (
    <div className='mt-16 flex items-center flex-col md:flex-row justify-between gap-4 md:items-start bg-gray-800 p-8 rounded-lg'>

      <div className='flex flex-col gap-2 items-center md:items-start'>
        <Link href="" className='flex items-center gap-2 '>
          <Image src="/logo.jpeg"  alt='log' width={36} height={36} className=''/>
          <p className='hidden md:block uppercase text-md font-medium text-white tracking-wider'>cako</p>
        </Link>
        <p className='text-sm text-gray-400'>c 2025 cako</p>
        <p className='text-sm text-gray-400'>All right reserved</p>
      </div>

      <div className='flex flex-col gap-2 text-sm text-gray-400 items-center md:items-start'>
        <p className='text-lg text-white'>Links</p>
        <Link href="">Homepage</Link>
        <Link href="">Contact</Link>
        <Link href="">Terms of Service</Link>
        <Link href="">Privacy policy</Link>
      </div>

      <div className='flex flex-col gap-2 text-sm text-gray-400 items-center md:items-start'>
        <p className='text-lg text-white'>Links</p>
        <Link href="">All product</Link>
        <Link href="">Ne arrivage</Link>
        <Link href="">Best sellers</Link>
        <Link href="">sale</Link>
      </div>

      <div className='flex flex-col gap-2 text-sm text-gray-400 items-center md:items-start'>
        <p className='text-lg text-white'>Links</p>
        <Link href="">Homepage</Link>
        <Link href="">Contact</Link>
        <Link href="">Terms of Service</Link>
        <Link href="">Privacy policy</Link>
      </div>
    </div>
  )
}

export default Footer
