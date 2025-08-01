import React from 'react'
import Reusecard from './Reusecard'

function App() {
  let objlist=[
    {
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwZZJmlZJdlRrWRyMzmwiNJtrass_vP3Axaw&s://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-118143566.jpg",
    "name":"Water",
    "Doller":"$40"
    },
    {
      "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdsH7agtC7cLOMWqx4cDFwiwF2GjpCsYdkCg&s",
      "name":"Tree",
      "Doller":"$40"
    },
    {
       "img":"https://i.pinimg.com/236x/9c/b0/70/9cb070d62dc738a0c3a1a408d68e4af5.jpg",
      "name":"Flower",
      "Doller":"$40"
    },
    {
      "img":"https://images.unsplash.com/photo-1420593248178-d88870618ca0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bmF0dXJlJTIwdHJlZXxlbnwwfHwwfHx8MA%3D%3D",
      "name":"branches",
      "Doller":"$40"
    }

  ]
  return (
    <div className='bg-lime-50 h-screen w-full'>
      <h1 className='text-2xl justify-center'>NATURE</h1>
      
        <div className='flex justify-center gap-4'>
          {
            objlist.map(n=>
              <>
                <div className='mt-[200px] border-2 rounded-2xl'>
                  <img className='h-[400px] w-[300px]' src= {n.img}></img>
                  <div>{n.name}</div>
                  <div>{n.Doller}</div>
                  </div>
              </>
              
            )
          }
        </div>
      
      </div> 
    
  )
}

export default App


