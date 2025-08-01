import React from 'react'

function Reusecard(props) {
  return (
        <div className='bg-pink-300 grid grid-cols-3 grid-rows-3 gap-1.5 border-2 pb- mb-16'>
            {
                props.coutryInfo.map(c =>
                (
                    <div className='border-2 rounded-3xl  grid grid-cols-2 gridndigo-600-rows-2 bg-fuchsia-200  shadow-md hover:shadow-fuchsia-800  p-6  transition duration-800 hover:bg-blue-100 pl-7  mr-9 ml-9 mt-9'>
                        
                        <div className='text-center  bg-pink-500 gap-3  text-sm font-bold pb-9 shadow-md hover:shadow-indigo-300 items-center '>{c.name}</div><br/>
                       <div  className='grid grid-cols-2 grid-rows-2 border-1 pt-2.5' >
                        <div className='border-1'>{c.president}</div>
                        <div className='text-right border-1 justify-between'>{c.national_food}</div>
                        <div>{c.phone_code}</div>
                        <div className='text-right'>{c.symbol}</div>
                        </div>
                         
                        
                    </div>

                    
                )

                )
            }
        </div>
  )
}

export default Reusecard
