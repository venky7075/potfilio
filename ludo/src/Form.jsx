import {useState} from "react";
export default function Form(){
    let [fullName,setFullName]=useState("");
    let handle=(event)=>{setFullName(event.target.value);
        console.log(event.target.value)}
    return (
        <>
        <form>
            <label htmlFor="fullname">Full Name</label>
            <input placeholder="enter your name" type="text" value={fullName} onChange={handle} id="fullname"></input>
            <label htmlFor="username">user Name</label>
            <input placeholder="enter your name" type="text" value={fullName} onChange={handle} id="username"></input>
            <button>Submit</button>
        </form>
        </>
    )
}