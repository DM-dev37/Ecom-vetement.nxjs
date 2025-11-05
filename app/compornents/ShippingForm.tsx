import React from 'react'
import { useForm } from 'react-hook-form'
import {shippingFormInputs, shippingFormSchema} from '../data'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight } from 'lucide-react';
import { SubmitHandler} from 'react-hook-form';
import { useRouter } from "next/navigation";

function ShippingForm({setShippingForm}:{setShippingForm:(data:shippingFormInputs) => void}) {

 const {register, handleSubmit, formState:{errors},} =useForm<shippingFormInputs>({
  resolver:zodResolver(shippingFormSchema),
 });

  const router = useRouter ();

  const handelShippingForm:SubmitHandler<shippingFormInputs>= (data) => {
    setShippingForm(data);
    router.push("/cart?step=3", {scroll: false})
  };

  return (
    <div>
      <form className='flex flex-col gap-4'onSubmit={handleSubmit(handelShippingForm)}>
        <div className='flex flex-col gap-1'>
          <label htmlFor='name' className='text-xs text-gray-500 font-meduim'>Name</label>
          <input type='text' id='name' placeholder='John Doe' {...register("name")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.name && <p className='text-red-500 text-xs'>{errors.name.message}</p>}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='email' className='text-xs text-gray-500 font-meduim'>Email</label>
          <input type='email' id='email' placeholder='Johndoe@gmail.com' {...register("email")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.email && <p className='text-red-500 text-xs'>{errors.email.message}</p>}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='phone' className='text-xs text-gray-500 font-meduim'>Phone</label>
          <input type='text' id='phone' placeholder='1234567890' {...register("phone")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.phone && <p className='text-red-500 text-xs'>{errors.phone.message}</p>}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='adress' className='text-xs text-gray-500 font-meduim'>adress</label>
          <input type='text' id='adress' placeholder='st joseph 123 wolrd street' {...register("adress")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.adress && <p className='text-red-500 text-xs'>{errors.adress.message}</p>}
        </div>
        
        <div className='flex flex-col gap-1'>
          <label htmlFor='city' className='text-xs text-gray-500 font-meduim'>city</label>
          <input type='text' id='name' placeholder='new work' {...register("city")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.city && <p className='text-red-500 text-xs'>{errors.city.message}</p>}
        </div>

        <button
          className="text-white bg-gray-700 rounded-md py-2 w-full cursor-pointer flex items-center justify-center gap-2 hover:bg-gray-900 transition-all duration-300"
         type='submit'
        >
          Continue
          <ArrowRight className="w-3 h-3" />
        </button>
      </form>
    </div>
  )
}

export default ShippingForm
