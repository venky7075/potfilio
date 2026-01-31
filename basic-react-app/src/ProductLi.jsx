import Product from "./Product.jsx";
function ProductLi(){
    let pp=["fast","durable"];
    
    return(
        <>
    <Product title="phone" des="This is a phone" pp={pp}></Product>
    <Product title="laptop" des="This is a laptop" feat={{a:"high"}}></Product>
    <Product title="Desktop" des="This is a desktop"></Product>
    </>
    );
}
export default ProductLi;