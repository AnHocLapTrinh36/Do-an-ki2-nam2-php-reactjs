import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';

const detailBrand = () => {
    const [brand,setBrand]=useState({});
    const [searchParams]=useSearchParams();
    const id= searchParams.get("id");
    useEffect(()=>{
        fetch(`http://localhost/api/get-brands.php?id=${id}`)
        .then((res)=>res.json())//chuyen du lieu sang json
        .then(data=>setBrand(data))
        .catch(err=>console.error("loi khi fetch thuong hieu",err));
    },[id])
  return (
    <div className='p-6 w-full mx-auto'>
      <h2 className='text-2xl font-bold mb-6 text-center'>chi tiết thương hiệu </h2>
      <div className='border p-6 rounded shadow bg-white text-center mb-12'>
        {
            brand.name?(
                <div className="inner-one">
                    <div className="container">
                        <div className="">id thương hiệu là :{brand.id}</div>
                        <div className="">tên thương hiệu là :{brand.name}</div>
                        <div className="">trạng thái  thương hiệu là :{brand.status}</div>
                        <div className="">thời gian tạo thương hiệu là :{brand.created_at}</div>
                    </div>
                </div>
            ):(<p>đang tải...</p>)
        }
      </div>
    </div>
  )
}

export default detailBrand
