
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Search from './SearchBar'
import { Bell, Home} from 'lucide-react'
import ShoppingCardIcon from './ShoppingCardIcon'

function Navbar() {
  return (
    <div>
        <nav className='w-full flex items-center justify-between border-b-4 border-gray-300 rounded-md p-4'>
            {/* LEFT */}
            <Link href="/" className='flex items-center'>
                <Image src="/logo.jpeg"  alt='log' width={36} height={36} className='w-6 h-6 md:w-9 md:h-9'/>
                <p className='hidden md:block uppercase text-md font-medium tracking-wider'>cako</p>
            </Link>

            {/* RIGHT */}
                <div className='flex items-center gap-4'>
                   <Search/> 
                   <Link href="/"><Home className='w-5 h-5'/></Link>
                   <Bell className='w-5 h-5'/>
                   <ShoppingCardIcon/>
                   <Link href="/login" >Sign In</Link>
                </div>
        </nav>
    </div>
  )
}

export default Navbar
