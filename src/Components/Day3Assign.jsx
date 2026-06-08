import { useState } from "react";
import "./External.css";
const Assignment=(Props)=>{
const[likes1,SetLikes1]=useState(0);
const [dislikes1,SetDislikes1]=useState(0);
const[likes2,SetLikes2]=useState(0);
const [dislikes2,SetDislikes2]=useState(0);
const[likes3,SetLikes3]=useState(0);
const [dislikes3,SetDislikes3]=useState(0);
return (
<>

<div className="head">
    <div>
        <h1 style={{color:"0f172a",marginLeft:"8vh"}}>Post1</h1>
<fieldset className="post1">
<div className="button">
<button onClick={()=>{
    SetLikes1(likes1+1);
}}> 👍{likes1}</button>

<button onClick={()=>{
    SetDislikes1(dislikes1+1);
}}>👎 {dislikes1}</button>
</div>
</fieldset>
</div>
<div>
<h1 style={{color: "#ffffff",
textShadow: "2px 2px 4px rgba(0,0,0,0.3)",marginLeft:"8vh"}}>Post2</h1>
<fieldset className="post2">
<div className="button">
<button onClick={()=>{
    SetLikes2(likes2+1);
}}> 👍{likes2}</button>

<button onClick={()=>{
    SetDislikes2(dislikes2+1);
}}>👎 {dislikes2}</button>
</div>

</fieldset>
</div>
<div>
<h1 style={{color:"0f172a",marginLeft:"8vh"}}>Post3</h1>
<fieldset className="post3">
<div className="button">
<button onClick={()=>{
    SetLikes3(likes3+1);
}}> 👍{likes3}</button>

<button onClick={()=>{
    SetDislikes3(dislikes3+1);
}}>👎 {dislikes3}</button>
</div>
</fieldset>
</div>
</div>
    

</>)
}
export default Assignment;