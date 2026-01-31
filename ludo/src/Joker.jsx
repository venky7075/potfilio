import { useState } from "react";

export default function Joker(){
    let [joke,setJoke]=useState({});
    const URL="https://official-joke-api.appspot.com/random_joke";
    const getjoke=async ()=>{
        let res=await fetch(URL);
        let json=await res.json();
        setJoke({setup:json.setup,punchline:json.punchline})
    }
    return(
        <>
        <p>Jokes</p>
        <h2>{joke.setup}</h2>
        <h2>{joke.punchline}</h2>
        <button onClick={getjoke}>Joke</button>

        </>
    )
}