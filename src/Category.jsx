import { MdFreeBreakfast } from "react-icons/md";
import { TiThSmallOutline } from "react-icons/ti";
import { GiHamburger } from "react-icons/gi";
import { GiFullPizza } from "react-icons/gi";
import { PiBowlFoodBold } from "react-icons/pi";
import { GiNoodles } from "react-icons/gi";
import { RiBowlFill } from "react-icons/ri";

const Categories=[
    {
        id:1,
        name:"All",
        image:<TiThSmallOutline className='w-[60px] h-[60px] text-green-500' />
    },
    {
        id:2,
        name:"breakfast",
        image:  <MdFreeBreakfast className='w-[60px] h-[60px] text-green-500'/>
    },
    {
        id:3,
        name:"soups",
        image:  <RiBowlFill className='w-[60px] h-[60px] text-green-500'/>
    },
    {
        id:3,
        name:"pasta",
        image:  <GiNoodles className='w-[60px] h-[60px] text-green-500'/>
    },
    {
        id:5,
        name:"main_course",
        image: <PiBowlFoodBold className='w-[60px] h-[60px] text-green-500'/>
    },
    {
        id:6,
        name:"pizza",
        image: <GiFullPizza className='w-[60px] h-[60px] text-green-500'/>
    },
    {
        id:7,
        name:"burger",
        image: <GiHamburger className='w-[60px] h-[60px] text-green-500'/>
    }
]
export default Categories