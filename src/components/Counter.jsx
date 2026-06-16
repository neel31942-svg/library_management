import { useState } from "react";


const Counter=()=>{
    // how to use useState Hook
    const[number,setNumber]=useState(0);
    const handleIncrement=()=>{
        if (number==1) {
            alert("this is CHAMP NEEL")
            
        }
        setNumber(number+1);

    }
    const handleDecrement=()=>{
        if (number==0) {
            alert("number below 0 is not allowed")
            return;
        }
        setNumber(number-1);
    }
    return(
        <>
        <button onClick={handleIncrement}>Increment+</button>
        <h1>{number}</h1>
        <button onClick={handleDecrement}>Decrement</button>
        </>
    )
};
export default Counter;
