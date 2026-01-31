import "./Product.css";
function Product(props){
    let features=props.pp?.map((feat)=>{return <li>{feat}</li>;});
    return (
        <div className="Product">
            <h1>{props.title}</h1>
            <h2>{props.des}</h2>
            <p> {features}</p>
            <p>{props.feat?.a}</p>
        </div>
);
}
export default Product; 