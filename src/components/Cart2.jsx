import React from 'react'
import image1 from '../assets/image1.avif'
import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { RemoveItem,IncrementQty, DecrementQty } from '../redux/cartSlice'; 

function Cart2({name,id,price,image,qty}) {
  let dispatch=useDispatch()

  return (
    <div className='w-full h-[120px] p-2 shadow-lg justify-between flex'>
       <div className='h-full w-[60%] flex gap-5'>
        <div className='w-[50%] h-full overflow-hidden rounded-lg '>
            <img src={image} alt="" className='object-cover'/>
        </div>
        <div className='w-[40%] flex-col gap-3 h-full'>
             <div className='font-semibold text-lg text-gray-600'>{name}</div>
             <div className='h-[50px] flex w-[110px] bg-slate-400 rounded-lg shadow-lg overflow-hidden font-semibold border-2 border-green-400 text-xl'> 
              <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-200' onClick={()=>{qty>1?dispatch(DecrementQty(id)):1}}>-</button>
              <span className='w-[40%] h-full bg-gray-200 flex justify-center items-center text-green-400'>{qty}</span>
              <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-200' onClick={()=>{dispatch(IncrementQty(id))}}>+</button>
             </div>
        </div>
       </div>
       <div className='flex flex-col justify-start items-end gap-6'>
       <span className='text-xl text-green-400 font-semibold '>Rs {price}/-</span>
       <RiDeleteBin5Line className='text-red-600  w-[30px] h-[30px] cursor-pointer' onClick={()=>dispatch(RemoveItem(id))}/>
       </div>
    </div>
  )
}

export default Cart2