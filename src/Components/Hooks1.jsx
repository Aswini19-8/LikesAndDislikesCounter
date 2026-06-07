import { useEffect, useState } from "react";
const Hook1=({msg})=>{
    const[comment,setComment]=useState("");
   
    return(
        <>
         <label htmlFor="comments" >Comments: </label>
        <input type="text" id="comments" value={comment}
        onChange={(e)=>{
            
            console.log(e.target.value);
            setComment(e.target.value)
        }}/>
       
        <h2>{comment}</h2>
        <Child msg={msg}></Child>
        </>
    )
}

const Child=({msg})=>{
return(
    <>
    <h1>Child</h1>
    {msg}
    <h6>it involves prop drilling
    </h6>
    </>
)
}
export default Hook1;