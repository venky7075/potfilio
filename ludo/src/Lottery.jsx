import { useState } from "react";
import "./Lottery.css";
import { genTicket ,sum} from "./helper";

export default function Lottery() {
    const [ticket, setTicket] = useState(genTicket(3));
    let iswinning=(sum(ticket)==15);
    let buyTicket=()=>{
        setTicket(genTicket(3));
    }
    return (
        <>
            <h1>Lottery game</h1>
             <div className="ticket">
                <span>{ticket[0]}</span>
                <span>{ticket[1]}</span>
                <span>{ticket[2]}</span>
            </div>
            <br></br>
            <button onClick={buyTicket}>Buy A New Ticket</button>
            <h4>{iswinning?"Congratulations! You Won":"Better luck next time"} </h4>
        </>
    );
}
