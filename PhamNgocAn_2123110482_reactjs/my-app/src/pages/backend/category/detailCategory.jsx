import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router';

const detailCategory = () => {
   const [category,setCategory]=useState({});
    const [searchParams]=useSearchParams();
    const id= searchParams.get("id");
    useEffect(()=>{
        fetch(`http://localhost/api/get-categroys.php?id=${id}`)
        .then((res)=>res.json())//chuyen du lieu sang json
        .then(data=>setCategory(data))
        .catch(err=>console.error("loi khi fetch danh muc",err));
    },[id])
  return (
    <div className='p-6 w-full mx-auto'>
      <h2 className='text-2xl font-bold mb-6 text-center'>chi tiết danh mục  </h2>
      <div className='border p-6 rounded shadow bg-white text-center mb-12'>
        {
            category.name?(
                <div className="inner-one">
                    <div className="container">
                        <div className="">id thương hiệu là :{category.id}</div>
                        <div className="">tên thương hiệu là :{category.name}</div>
                        <div className="">thời gian tạo thương hiệu là :{category.created_at}</div>
                    </div>
                </div>
            ):(<p>đang tải...</p>)
        }
      </div>
    </div>
  )
}

export default detailCategory
