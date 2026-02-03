import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import config from '../../../config';

const productDetail = () => {
  const [product,setProduct]=useState({});
  const[searchParams]=useSearchParams();
  const id=searchParams.get("id");
  useEffect(()=>{
    fetch(`http://localhost/api/get-products.php?id=${id}`)
    .then((res)=>res.json())//chuyen json sang object javaScript
    .then(data=>setProduct(data))
    .catch(err=>console.error("loi khi fetch san pham",err));
  },[id])
  return (
    <div className='p-6 w-full max-auto'>
      <h2 className='text-2xl font-bold mb-6 text-center'>Chi tiết sản phẩm </h2>
      <div className="border p-6 rounder shadow bg-white text-center mb-12">
        {
          product.name ?(
            <div className="inner-one">
              <div className="product">
                <div className="mb-4">
                  <img src={`${config.imageBaseURL}${product.imageUrl}`} alt=""
                  className='w-64 h-auto mx-auto  rounded object-cover' />
                </div>
                <div className="text-xl mb-2">tên sản phẩm: {product.nam}</div>
                <div className="text-lg text-gray-700 mb-1">
                  giá:{product.price.toLocaleString()}VND
                </div>
                <div className="text-md text-gray-600">Thương hiệu: {product.brand}</div>
                <div className="text-md text-gray-600">id: {product.id}</div>
                <div className="text-md text-gray-600">Brand_id: {product.brand_id}</div>
              </div>
            </div>
          ):(<p>Sản phẩm không tồn tại </p>)
        }
      </div>
    </div>
  )
}

export default productDetail
