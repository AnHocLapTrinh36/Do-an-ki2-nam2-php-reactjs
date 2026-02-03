import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const brands = () => {
    const [brands,setBrands]=useState([]);
    useEffect(()=>{
        fetch("http://localhost/api/get-brands.php")
        .then((res)=>res.json())//chuyen du lieu sang json
        .then((data)=>setBrands(data))
        .catch((err)=>console.error("loi khi fetch san pham: ",err));
    },[])
  return (
    <div className='min-h-screen bg-gray-100 p-8'>
      <h1 className="text-3xl font-bold text-center mb-8">Danh sách thương hiệu </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {
            brands.map((brand)=>(
                <div className="bg-red-400   rounded-lg shadow-md p-4 flex flex-col items-center">
                    <Link to={`/product?brand=${brand.name}&keyword=${brand.name}`} className="text-lg font-semibold">{brand.name}</Link>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default brands
