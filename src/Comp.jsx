import React from 'react'


const Comp = ({ name, indexProp, signal, functionName }) => {
    
    
    return (

        <div className='bg-cyan-50 h-[50px] w-[50%] ml-60 mt-7 border-2 rounded-2xl flex justify-between'>
            
             <input id={indexProp} checked={signal} type='checkbox' className='m-3 ml-5 bg-yellow-300 size-4' />
                  
            <div className='text-red-500 ml-auto px-4 text-2xl font-bold cursor-pointer'>X</div>


        </div>
    )
}


export default Comp
