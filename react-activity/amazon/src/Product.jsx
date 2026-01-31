import "./Product.css";
import Price from "./Price.jsx";
 function Product({title,idx}){
    let oldPrice=[1200,1300,1400,2300];
    let newPrice=[5200,4300,2400,3300];
    let Des=[["Device is high fast","at low cost"],["Device is for showcase","portable"] ,["Heavily usaged device" ,"maintanable"], ["High durability","durable"]];
    return(
        <div className="Product">
            <p>{title}</p>
            <p> {Des[idx][0]}</p>
            <p> {Des[idx][1]}</p>
            <Price oldprice={oldPrice[idx]}  newprice={newPrice[idx]}></Price>
        </div>
        

    )
 }

 export default Product ;