import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
function Products() {
    const [products, setProducts] = useState([]);
    useEffect(()=>{
        // fetch('https://dummyjson.com/products').then(response=>response.json()).then(res=>console.log(res));
        fetch('https://dummyjson.com/products').then(response=>response.json()).then(res=>setProducts(res.products));
    }, []);

    // const { id } = useParams();

    return (
        <div>
            {/* <h1>Products</h1> */}
            {/* <p>Product ID: {id}</p> */}
            <div>
                <h2>Products List</h2>
                <ul>
                    {products.map((product)=>{
                        return (
                            <li key={product.id}>{product.title}{" "}
                            <Link to={`/productdetails/${product.id}`}>View Product</Link>
                            </li>
                    )})}
                </ul>
            </div>
        </div>
    );
}

export default Products;