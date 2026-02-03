import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import "./home/style3.css";
import config from '../../config';
import SearchProduct from './home/SearchProduct';
const Product = () => {
  const [SearchParams]=useSearchParams();
  const keyword=SearchParams.get('keyword');
  const [products,setProducts]=useState([]);
  const brand=SearchParams.get('brand');
  const category=SearchParams.get('category');
  useEffect(()=>{
    if(brand)
    {
      fetch(`http://localhost/api/get-products.php?brand=${keyword}`)//tuy duong dan noi dat file
      .then((res)=>res.json())
      .then((data)=>setProducts(data))
      .catch((err)=>console.error("loi khi fetch san pham ",err));
    }
    else{
      if(category)
      {
        fetch(`http://localhost/api/get-products.php?category=${category}`)
        .then((res)=>res.json())
        .then(data=>setProducts(data))
        .catch((err)=>console.error("loi khi fecth du lieu",err));
      }
      else{
    fetch(`http://localhost/api/get-products.php?${keyword}`)//tuy duong dan noi dat file
    .then((res)=>res.json())
    .then((data)=>setProducts(data))
    .catch((err)=>console.error("loi khi fetch san pham ",err));
      }
    }
  },[keyword]);

  return (
    <div className='p-6'>
      <h2>tieu de </h2>
      <div className="grid mx-auto gap-6">
        {
           products.length>0?(
             <div className='ProductContainer'>
           <div className="inner-one">
             { products.map((product)=>(
                  <div key={product.id} className="product">
                    <div className="inner-image">
                    <img src={`${config.imageBaseURL}${product.imageUrl}`} alt="" />
                    </div>
                   <div className="inner-name">{product.name}</div>
                    <div className="inner-price">
                    {product.price.toLocaleString()}VND
                    </div>
                  </div> 
                ))}
                </div>
           </div>
           ) :( 
            <p>khong co san pham nao de hien thi </p>
          ) 
        }
      </div>
    </div>
  );
}

export default Product
