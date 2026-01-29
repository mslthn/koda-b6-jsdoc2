import React from "react"
// import ButtonPlus from "./components/Button"
// import ButtonMin from "./components/buttonMin"
import Button from "./components/Button";
import DisplayNumber from "./components/DisplayNumber"

function App() {
    const [count, setCount] =  React.useState(0);
    return (
        <div className="h-screen w-screen flex flex-col gap-10 items-center justify-center">
            <div className="text-5xl">Counter</div>
            <div className="border-solid rounded-xl border-3 bg-gray-300 text-3xl gap-15 items-center justify-center w-xs h-max p-10 flex flex-row">
                <Button name="min" onChange={setCount} count={count} />
                <DisplayNumber value={count} />
                <Button name="plus" onChange={setCount} count={count} />
            </div>
        </div>
    )
}

export default App
