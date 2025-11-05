"use client"
import React from 'react'
import { useForm } from 'react-hook-form'
import {paymentFormInputs, paymentFormSchema} from '../data'
import { zodResolver } from '@hookform/resolvers/zod'
import { ShoppingCart } from 'lucide-react';
import { SubmitHandler} from 'react-hook-form';
import { useRouter } from "next/navigation";
import Image from 'next/image';

function PaymentForm() {

 const {register, handleSubmit, formState:{errors},} =useForm<paymentFormInputs>({
  resolver:zodResolver(paymentFormSchema),
 });

  const router = useRouter ();

  const handelPaymentForm:SubmitHandler<paymentFormInputs>= (data) => {
  };

  return (
    <div>
      <form className='flex flex-col gap-4'onSubmit={handleSubmit(handelPaymentForm)}>
        <div className='flex flex-col gap-1'>
          <label htmlFor='cardHplder' className='text-xs text-gray-500 font-meduim'>Name on card</label>
          <input type='text' id='cardHolder' placeholder='John Doe' {...register("cardHolder")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.cardHolder && <p className='text-red-500 text-xs'>{errors.cardHolder.message}</p>}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='cardNumber' className='text-xs text-gray-500 font-meduim'>Email</label>
          <input type='text' id='cardNumber' placeholder='1234567890123' {...register("cardNumber")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.cardNumber && <p className='text-red-500 text-xs'>{errors.cardNumber.message}</p>}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='expirationDate' className='text-xs text-gray-500 font-meduim'>expirationDate</label>
          <input type='text' id='expirationDate' placeholder='01/31' {...register("expirationDate")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.expirationDate && <p className='text-red-500 text-xs'>{errors.expirationDate.message}</p>}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='cvv' className='text-xs text-gray-500 font-meduim'>cvv</label>
          <input type='text' id='cvv' placeholder='123' {...register("cvv")} className='border-b border-gray-300 py-2 outline-none text-sm'/>
          {errors.cvv && <p className='text-red-500 text-xs'>{errors.cvv.message}</p>}
        </div>

        <div className='flex items-center gap-2 mt-4'>
            <Image src="" alt='' width={50} height={25} className='rounded-md'/>
            <Image src="" alt='' width={50} height={25} className='rounded-md'/>
            <Image src="" alt='' width={50} height={25} className='rounded-md'/>
        </div>
        <button
          className="text-white bg-gray-700 rounded-md py-2 w-full cursor-pointer flex items-center justify-center gap-2 hover:bg-gray-900 transition-all duration-300"
         type='submit'
        >
          checkout
          <ShoppingCart className="w-3 h-3" />
        </button>
      </form>
    </div>
  )
}

export default PaymentForm

