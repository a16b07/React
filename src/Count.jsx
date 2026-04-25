//import React from 'react'
import { useState } from 'react'

const Count = () => {

    const [count, setCount] = useState(0)
      const suma = () => {
        setCount(count + 1)
        //time.sleep(3)
        console.log(count)
      }
      const resta = () => {
        setCount(count - 1)
        //time.sleep(3)
        console.log(count)
      }
    
      return (
         <>
          <div> 
            <h1>Hola mundo</h1>
            <h2>{count}</h2>
            <button onClick={suma}>+</button>
            <button onClick={resta}>-</button>
          </div>
          </>
      )
//   return (
//     <div>Count</div>
    
//   )
}

export default Count