import React, { useState } from 'react'

function Filter() {
    const [getval, setval] = useState(

        [
            {
                name: "meghana",
                age: "20"
            },
            {
                name: "abhiyaa",
                age: "22"
            },
            {
                name: "chandu",
                age: "25"
            }
        ]
    )

    let filter = getval.filter((e)=>e.age > 20)


    return (
        <div>
            {
                filter.map(e =>
                    <>
                        <p>{e.name}</p>
                        <p>{e.age}</p>
                    </>

                )
            }

        </div>

    )
}

export default Filter
