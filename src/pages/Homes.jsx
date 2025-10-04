import React,{useState,useContext} from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Cart from '../components/Cart'
import { food_items } from '../food.js'
import {dataContext} from '../context/UserContext.jsx'
import { RxCross2 } from "react-icons/rx";
import Cart2 from '../components/Cart2.jsx'
import { useSelector } from "react-redux";
import { toast,ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';    


function Homes() {
 let {cate,setCate,input,showCart,setShowCart}=useContext(dataContext)

  function filter(category){
    if(category==="All"){
      setCate(food_items)
    }
    else{
      let newList=food_items.filter((item)=>(item.food_category===category))
      setCate(newList)
    }
  }

let items=useSelector(state=>state.cart)

let subtotal=items.reduce((total,item)=>total+item.qty*item.price,0)
let deliveryFee=20;
let taxes=subtotal*0.5/100;
let total=Math.floor(subtotal+deliveryFee+taxes)
  
  return (
    <div className='bg-slate-300 w-full min-h-screen'>
       <Nav/>
       {!input?<div className='flex flex-wrap justify-center items-center gap-6 w-[100%]'>
       {Categories.map((item,index)=>{
        return  <div key={index} className='w-[140px] h-[150px] bg-white flex flex-col items-start justify-start gap-5 p-5 text-[20px] text-gray-600 font-semibold rounded-lg shadow-xl hover:bg-green-200
        cursor-pointer transition-all duration-200' onClick={()=>filter(item.name)}>
          {item.image}
          {item.name}
           </div>
})}
  
  </div>:null}
       
  <div className='w-full flex flex-wrap justify-center gap-[20px] px-5 items-center pt-8 pb-8'>
    {cate.length>1? cate.map((item)=>(
          <Cart name={item.food_name} image={item.food_image} price={item.price} id={item.id} type={item.food_type}/>
    )):<div className='text-3xl text-green-500 justify-center pt-9'>No dish found</div>}
  
  </div>

  <div className={` w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto ${showCart?"translate-x-0":"translate-x-full"}`}>
       <header className='w-[100%] flex justify-between items-center'>
         <span className='text-green-400 text-[18px] font-semibold'>Order items</span>
         <RxCross2 className='text-green-400 text-[18px] font-semibold h-[30px] w-[30px] cursor-pointer hover:text-gray-600' onClick={()=>setShowCart(false)} />
       </header>
       {items.length>0?<>
       <div className='w-full mt-9 flex flex-col gap-8 '>
        {items.map((item)=>(
             <Cart2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty} />
        ))}
       </div>
       <div className='w-full border-t-2 border-b-2 border-gray-700 mt-7 flex flex-col gap-1 p-8'>
  <div className=' w-full justify-between flex items-center'>
    <span className='font-semibold text-lg text-gray-700'>Subtotal</span>
    <span className='text-lg font-semibold text-green-400'>Rs {subtotal}/-</span>
  </div>
  <div className=' w-full justify-between flex items-center'>
    <span className='font-semibold text-lg text-gray-700'>DeliveryFee</span>
    <span className='text-lg font-semibold text-green-400'>Rs {deliveryFee}/-</span>
  </div>
  <div className=' w-full justify-between flex items-center'>
    <span className='font-semibold text-lg text-gray-700'>taxes</span>
    <span className='text-lg font-semibold text-green-400'>Rs {taxes}/-</span>
  </div>
       </div>
     <div className=' w-full justify-between flex items-center p-6'>
    <span className='font-semibold text-2xl text-gray-700'>Total</span>
    <span className='text-lg font-semibold text-green-400'>Rs {total}/-</span>
  </div>
  <button className='w-[80%] p-3 bg-green-500 text-white hover:bg-green-400 rounded-lg transition-all' onClick={()=>{toast.success("Order Placed")}}>Place Order</button>
  </>:
  <div className='text-green-400 text-center text-2xl font-semibold pt-5'>Empty Cart</div>
  }
       
  </div>
  </div>
    
  )
}

export default Homes