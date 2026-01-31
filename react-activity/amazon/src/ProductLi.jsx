import Product from "./Product.jsx";

function ProductLi(){
   let styles={
    display:"flex",
    margin:"auto",
    justifyontent:"center",
    alignItems:"center"
};

    return(
        <div style={styles}>
        <Product title="Phone" idx={0}></Product>
        <Product title="laptop" idx={1}></Product>
        <Product title="mouse" idx={2}></Product>
        <Product title="Printer" idx={3}></Product>
        </div>
    );
}
export  default ProductLi;