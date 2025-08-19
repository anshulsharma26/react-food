import { useState } from "react";
import { useRouteError } from "react-router-dom";

const Error = () => {
    const [count,setCount] = useState(0);
    const data = useRouteError();
    console.log(data)
    return (
        <>
            <h1>Something went wrong 😭 {count}</h1>
            <button onClick={() => {setCount(count+1)}}> incremet </button>
        </>
    
    )
}

export default Error;