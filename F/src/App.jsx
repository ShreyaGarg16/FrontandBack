

import { useEffect } from "react";
import { useState } from "react";
import axios from 'axios';
function App() {
    const [product, setProduct] = useState([]);
    useEffect(() => {
      const fethcData= async ()=>{
        const res=await axios.get("https://fakestoreapi.com/products");
        setProduct(res.data);
      }
      fethcData();
    }, []);
    return (
        <>
            <div className="m-auto">
              {product.map((pro)=>{
                return (
                  <div>
                    <h2>{pro.title}</h2>
                    <img src={pro.image}/>
                  </div>
                )
              })}
            </div>
        </>
    );
}

export default App;
