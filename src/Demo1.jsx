import React,{useState} from 'react'
import { FaHome } from "react-icons/fa";
import { HiArrowCircleLeft } from "react-icons/hi";
import { FaAddressBook } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { AiFillPhone } from "react-icons/ai"
import { AiFillPushpin } from "react-icons/ai";
import { RiUserCommunityFill } from "react-icons/ri";
import { RiShoppingBasket2Line } from "react-icons/ri";
import { FaRegBell } from "react-icons/fa6";
import { IoMdSave } from "react-icons/io";
import { CgWebsite } from "react-icons/cg";

function Demo1() {
      
   /*let name=prompt("Ennter your name")
    const[mess,selmess]=useState(name)*/
    const [MembersOnline, setMembersOnline] = useState(26);
  const [UnpaidInvoices, setUnpaidInvoices] = useState(4);
  const [UnreadMessages, setUnreadMessages] = useState(2);
  

  const handleIncrement = () => {
    setMembersOnline(prev => prev + 1);
    setUnpaidInvoices(prev => prev + 1);    
    setUnreadMessages(prev => prev + 1);
   
  };

  const handleDecrement = () => {
    setMembersOnline(prev => Math.max(prev - 1, 0));
    setUnpaidInvoices(prev => Math.max(prev - 1, 0));
    setUnreadMessages(prev => Math.max(prev - 1, 0));
  
  };
      return (
    <div className='bg-cyan-200 w-full h-screen'>
      
        
        <div className='h-[90px] w-[100vw] bg-amber-50 text-3xl pb-7 '>
            
            <p>WEBSITE</p>
            <div className='ml-300 flex flex-row gap-5 '>
                     <RiShoppingBasket2Line size={40}/>
                     <FaRegBell size={40}/>
                     <IoMdSave size={40}/>

            
            </div>
           

         </div>
    
        <div className='flex gap-4'>
        <div className='h-[85vh] bg-amber-50 w-[60px]'>
                <FaHome size={50}/> <br/>
                <FaAddressBook size={50}/> <br/>
                <SlCalender size={50}/> <br/>
                <AiFillPhone size={50}/><br/>
                <AiFillPushpin size={50}/><br/>
                <RiUserCommunityFill size={50}/>
                
            
                
        </div>
        <div>
            
            <p className='text-2xl'>HI I'M MEGHANA</p>
            <p>This is what we've got today</p>
            <div className="flex space-x-2 ml-300">
            <button
              onClick={handleIncrement}
              className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600"
            >
              +
            </button>
            <button
              onClick={handleDecrement}
              className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600"
            >
              -
            </button>
           </div>
             <div className='flex justify-center flex-wrap gap-20 ml-40 mb-100 '>
                <div className='bg-pink-300 h-56 w-90 mt-70 border-2 rounded-2xl justify-center space-y-2'>
                    <p className='text-2xl text-black justify-between flex items-center gap-2'>MEMBERS ONLINE</p>
                    <h2 className="text-3xl font-bold text-white">{MembersOnline}/88</h2>
                </div>
                <div className='bg-pink-300 h-56 w-90 mt-70 border-2 rounded-2xl'>
                     <p className='text-2xl text-black justify-between flex items-center gap-2'>UNPAID INVOICES</p>
                     <h2 className="text-3xl font-bold text-white">{UnpaidInvoices}</h2>
                </div>
                   

                <div className='bg-pink-300 h-56 w-90 mt-70 border-2 rounded-2xl'>
                     <p className='text-2xl text-black justify-between flex items-center gap-2'>UNREAD MESSAGE</p>
                     <h2 className="text-3xl font-bold text-white">{UnreadMessages}</h2>
                </div>
                   


                  
            
            </div>
                

        </div>
        
        </div>


    </div>
  )
}

export default Demo1
