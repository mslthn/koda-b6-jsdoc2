// import { useState } from "react"

// export default function ButtonPlus() {
//     // const [count, setCount] = useState(0)

//     function clickPlus() {
//         setCount(count+1)
//     }
//     return <button onClick={clickPlus}>+</button>
// }
function ButtonPlus({onPlus}) {
    return (
        <button className="border-solid rounded-xl border-2 p-5" onClick={onPlus}>+</button>
    )
}

export default ButtonPlus
