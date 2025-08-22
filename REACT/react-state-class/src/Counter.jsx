import { useEffect, useState } from "react";

export default function Counter() {
    let [count, setCount] = useState(0);
  
    let intCount = () => {
        setCount ((currCount) => currCount + 1);
       
    };

    useEffect(function printSomething() {
        console.log("this is a side-effects");
    })

    return (
        <div>
            <h3>Count = {count}</h3>
            <button onClick={intCount}>+1</button>
        </div>
    );
}