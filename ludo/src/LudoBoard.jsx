
import {useState} from "react";
export default function LudoBoard(){
    let [Moves,setMoves]=useState({blue:0,red:0,yellow:0,green:0});
    let updateBlue=()=>{
        setMoves(
            (preMoves)=>{
                return(
                    {...preMoves,blue:preMoves.blue+1}

                );
            }
        )

    }
    let updateYellow=()=>{
        setMoves(
            (preMoves)=>{
                return(
                    {...preMoves,yellow:preMoves.yellow+1}

                );
            }
        )

    }
        let updateGreen=()=>{
        setMoves(
            (preMoves)=>{
                return(
                    {...preMoves,green:preMoves.green+1}

                );
            }
        )

    }
        let updateRed=()=>{
        setMoves(
            (preMoves)=>{
                return(
                    {...preMoves,red:preMoves.red+1}

                );
            }
        )

    }

    return(
        <>
        <p>Game Begins</p>
        <div className="board">
        <p>Blue moves={Moves.blue}</p>
        <button onClick={updateBlue} style={{backgroundColor:"blue"}}>+1</button>        
        <p>Yellow moves={Moves.yellow}</p>
        <button style={{backgroundColor:"yellow"}} onClick={updateYellow}>+1</button>    
        <p>Green moves={Moves.green}</p>
        <button style={{backgroundColor:"green"}} onClick={updateGreen}>+1</button>
        <p>Red moves={Moves.red}</p>
        <button style={{backgroundColor:"red"}} onClick={updateRed}>+1</button>    
            
        </div>
        </>
    );
}
