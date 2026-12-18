import { useState } from "react";


function Counter2()
{

    let [age,setage]=useState(10);

    function incage()
    {
        setage(++age);
    }
    return(
        <>
        <h2> Age: {age}</h2>
        <button onClick={incage}> Incremnet Age</button>
         <button onClick={()=>setage(--age)}> Decrement  Age</button>
        </>
    )
}
export default Counter2;