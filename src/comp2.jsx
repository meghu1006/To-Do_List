import React from 'react'

function comp2() {
    const list=[
        {
            name:"meghana",
            age:"20"
        },
        {
            name:"abhiyaa",
            age:"22"
        },
        {
            name:"chandu",
            age:"25"
        }

    ]

  return (
    <div>
      {
        list.map(e=>
        {
            e.name,
            e.age
        }

        )
      }
    </div>
  
  )
}

export default comp2
