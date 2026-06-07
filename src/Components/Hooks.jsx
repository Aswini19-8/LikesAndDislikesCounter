import { useEffect, useState } from "react";

const Hook=()=>{
    const[name,setName]=useState("Aswini");
    const[count,setCount]=useState(0);
    const[likes,setLikes]=useState(0);
    useEffect(()=>{
        setName("naini")
    },[])
    return(
        <>
         <h1>{name}</h1>
           <button onClick={()=>{
            setCount(count+1)
           }}>count is{count}</button>
           <h1>Likes {likes}</h1>
           <button onClick={()=>{
            setLikes(likes+1)
           }}>Likes</button>
            <button onClick={()=>{
            setLikes(likes-1)
           }}>DisLike</button>
           {
            likes>=10 ?
            <p>Your videos reaching out!!!</p>:<p>Your videos not reaching more!!</p>
           }
        </>
    )
}
export default Hook;