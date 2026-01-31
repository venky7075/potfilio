import { useEffect, useState } from "react"

export default function Commform(){
    useEffect(()=>{console.log("effect function");})
    let [formData,setformData]=useState({username:"",comment:"",rating:0});
    let handle=(event)=>{
        setformData((currData)=>{
            return {...currData,[event.target.name]:event.target.value}
        })
    };
     let handleSubmit=(event)=>{
        event.preventDefault();
        console.log(formData);
        setformData({username:"",comment:"",rating:0});
    };
    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="Username" type="text" name="username" value={formData.username} onChange={handle}></input>
            <br></br>
            <input placeholder="write somthing" type="textarea" name="comment" value={formData.comment}  onChange={handle}></input>
            <br></br>
            <input placeholder="rating" type="number" name="rating" value={formData.rating}  onChange={handle}></input>
            <br></br>
            <button> Add Comment</button>
        </form>
    )
}