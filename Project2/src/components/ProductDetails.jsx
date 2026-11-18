import React from "react";
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
function ProductDetails(){
    const { id } = useParams();
    const [product, setProduct] = useState({});
    useEffect(()=>{
        fetch(`https://dummyjson.com/products/${id}`).then(response=>response.json()).then(res=>setProduct(res));
    }, []);
    if(id < 1 || id > 30){
        return (
        <h1>No Product Found!</h1>
        );
    }
    return (
        <div>
            <h2>Product Details</h2>
            <h3>{product.title}</h3>
            <h3>{product.description}</h3>
            <h3>{product.price}</h3>
        </div>
    )
}





export default ProductDetails;