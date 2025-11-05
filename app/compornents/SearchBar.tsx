import { Search } from 'lucide-react'
import React from 'react'

function SearchBar() {
  return (
    <div className='hedden sm:flex items-center gap-2 rounded-md ring ring-gray-300 px-2 py-1 shadow-md'>
      <Search className='w-4 h-4 text-gray-500'/>  
      <input 
      type='text'
      placeholder='search...'
      id='search'
      className='text-sm outline-0 '
      />
    </div>
  )
}

export default SearchBar
