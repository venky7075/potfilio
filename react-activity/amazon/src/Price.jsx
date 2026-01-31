export default function Price({oldprice,newprice}){
    let oldstyles={textDecorationLine:"line-through",};
    let newstyles={fontWeight:"bold"};
    return (<div style={{height:"40px",backgroundColor:"grey",textAlign:"center",borderBottomLeftRadius:"14px",borderBottomRightRadius:"14px",}}>
        <span style={oldstyles}>{oldprice}</span> 
        &nbsp;
        <span style={newstyles}>{newprice}</span>
    </div>);
}