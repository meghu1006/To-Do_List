import React from 'react'
import { TbBrandGmail } from "react-icons/tb";
import { FaRegHeart } from "react-icons/fa6";
import { FaHome } from "react-icons/fa";


function Newproj() {
   let objlist = [
      {
         "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJDVoK5yAR6BwZxE5-b-e9SlPcPSVz9PlB2g&s",
         "name": "product",
         "Rupees": "Rs400"
      },
      {
         "img": "https://images.unsplash.com/photo-1649433911119-7cf48b3e8f50?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2xvdGhzfGVufDB8fDB8fHww",
         "name": "cloths",
         "Rupees": "Rs4000"
      },
      {
         "img": "https://t4.ftcdn.net/jpg/00/96/91/23/360_F_96912393_et1FLAuWz8H7rU5JU2QvzJ8SHacFHeHm.jpg",
         "name": "shoe",
         "Rupees": "Rs1000"
      },
      {
         "img": "https://img.freepik.com/free-photo/close-up-collection-make-up-beauty-products_23-2148620012.jpg?t=st=1745876697~exp=1745880297~hmac=31a27ced67177edbc92046ea8a1a280a33a8d4e2a999498297f3a9983d0ed722",
         "name": "costomize",
         "Rupees": "Rs1000"
      },
      {
         "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjfpZjoAshhVtyuEWedc_E08H-cLb_5zkvAw&s",
         "name": "oil",
         "Rupees": "Rs1000"
      }


   ]
   return (
      <div className='w-full h-screen bg-[url(https://png.pngtree.com/thumb_back/fh260/background/20201104/pngtree-technology-background-binary-computer-code-vector-illustration-image_458703.jpg)] bg-no-repeat bg-cover'>

         <div className=' text-amber-300 flex gap-4 '>
            <TbBrandGmail size={40} className='mt-8 ml-8 shadow-lg shadow-red-600' />
            <p className='mt-8 ml-6 text-4xl'>WIZARDS</p>
            <button className='bg-cyan-600 mt-2 ml-250 shadow-lg shadow-orange-800 border-4 text-white py-1 px-2 rounded hover:bg-blue-700'>subscribe</button>
            <button className='bg-amber-400 mt-2 mr-250shadow-lg shadow-orange-800 border-4 text-white py-1 px-2 rounded hover:bg-blue-700'>GET STARTED</button>

         </div>
         <div className='flex ml-250 text-white gap-4 mb-20'>
         
            <li className='text-amber-300'><u>HOME</u></li>
            <li > INFO</li>
            <li>CONTACT</li>
            <li>ABOUT US</li>
            <li>PRODUCTS</li>

         </div>
         <div className='mb-40 ml-58 text-amber-50 mt-24 text-2xl'>
            <p>saya sedang</p>
            <p>mencari <b className='text-amber-300'>beras</b></p>
            <p className='text-amber-50 text-2xl italic'>kami menyediakan kebutuhan sehari-hari mu dengan aman<br /> dan nyaman serta murah</p>
         </div>
         <div>
            <button className='bg-amber-400 h-10 ml-28  w-20 shadow-lg shadow-orange-800 border-2 rounded-2xl text-white py-2 px-4  hover:bg-blue-700'>login</button>
            <button className='bg-amber-400 h-10 ml-28  w-20 shadow-lg shadow-cyan-500/50 border-2 rounded-2xl  text-white py-2 px-4  hover:bg-blue-700'>logout</button>
            <h1 class="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-2xl mt-54 border-2 bg-indigo-400 text-white py-2 px-4 rounded hover:bg-blue-700" >
               WELCOME TO MY WEBSITE
            </h1>
         </div>
         <div className='ml-270 w-80 mb-80'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9wRe-7LX8QtskbDCOzkeqRUOL9KA13Ma7pA&s" alt="" />
         </div>

         <div className=' w-full h-screen  flex gap-40 mr-900  bg-[url(https://png.pngtree.com/thumb_back/fh260/background/20201104/pngtree-technology-background-binary-computer-code-vector-illustration-image_458703.jpg)] bg-no-repeat bg-cover'>

            
               <div className="px-4">
                  <div className="grid grid-cols-4 grid-rows-1 gap-15 justify-items-center">
                     {objlist.map((n, idx) => (
                        <div
                           key={idx}
                           className="w-[320px] h-[380px] bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg hover:scale-105 transition  flex-col mt-12"
                        >
                           <img
                              src={n.img}
                              alt={n.name}
                              className="w-full h-48 object-cover"
                           />
                           <div className="p-4">
                              <div className="text-lg font-semibold">{n.name}</div>
                              <div className="text-indigo-600 font-bold mt-2">₹{n.Rupees}</div>
                           </div>
                              
                        </div>
                     ))}
                  </div>
               </div>


            
            <div>

            </div>


         </div>
         <div className="flex justify-center">
            <button className="block mx-auto bg-amber-400 mt-2 shadow-lg shadow-orange-800 border-4 text-white py-2 px-8 rounded hover:bg-red-500">
               <FaRegHeart size={20} /> WHISHLIST
            </button>
         </div>
         <div className='h-full w-screen bg-gray-900'>
              <img  className='h-full w-screen '  src="https://www.andindia.com/on/demandware.static/-/Sites-AND-Library/default/dwf76f8f6c/images/July%202025/23_July/Mini_50_section_desktop.jpg" alt="" />

         </div>

      </div>


   )
}

export default Newproj
 