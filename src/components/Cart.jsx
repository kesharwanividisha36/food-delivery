import React from 'react'
import image1 from "../assets/image1.avif"
import { LuVegan } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast,ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';  
 
function Cart({name,image,id,price,type}) {
 let dispatch=useDispatch()
  return (
    <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-green-300'>
        <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
         <img src={image} alt="" className='object-cover'/>
        </div>
        <div className='text-2xl font-semibold '>
{name}
        </div>
        <div className='w-full flex justify-between items-center'>
<div className='text-lg text-green-500 font-bold'> Rs {price}/-</div>
<div className='justify-center flex items-center text-green-500 font-semibold text-lg gap-2'>{type==="veg"?<LuVegan />:<GiChickenOven />}
    <span>{type}</span></div>
        </div>
        <button className='w-full p-3 bg-green-500 text-white hover:bg-green-400 rounded-lg transition-all' onClick={()=>{dispatch(AddItem({id:id,name:name,price:price,image:image,qty:1}))
      toast.success("Item added")}
      }>Add to dish</button>
    </div>
  )
}

export default Cart