// import { useState } from "react"

// export default function ButtonMin() {
//     // const [count, setCount] = useState(10)

//     function clickMin() {
//         setCount(count-1)
//     }
    
//     return <button onClick={clickMin}>-</button>
// }
function ButtonMin({onMin}) {
    return (
        <button className="border-solid rounded-xl border-2 p-5" onClick={onMin}>-</button>
    )
}

export default ButtonMin
