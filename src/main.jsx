import {createRoot} from "react-dom/client"
import { useState } from "react"
import ButtonPlus from "./components/buttonPlus"
import ButtonMin from "./components/buttonMin"
import DisplayNumber from "./components/number"

const el = document.getElementById("root")
const root = createRoot(el)

function Main() {
    const [count, setCount] = useState(0)
    
    const handlePlus = () => {
        if(count < 10) {
            setCount(count + 1)
        }
    }

    const handleMin = () => {
        if( count > 0) {
            setCount(count - 1)
        }
    }

    return (
        <div className="h-screen w-screen flex flex-col gap-10 items-center justify-center">
            <div className="text-5xl">Counter</div>
            <div className="border-solid rounded-xl border-3 bg-gray-300 text-3xl gap-15 items-center justify-center w-max h-max p-10 flex flex-row">
                <ButtonMin onMin={handleMin}/>
                <DisplayNumber value={count}/>
                <ButtonPlus onPlus={handlePlus}/>
            </div>
        </div>
    )
}
root.render(<Main/>)