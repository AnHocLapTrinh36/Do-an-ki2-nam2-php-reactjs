import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';

const detailOrder = () => {
  const [order,setOrder]=useState({});
    const [searchParams]=useSearchParams();
    const id= searchParams.get("id");
    useEffect(()=>{
        fetch(`http://localhost/api/get-orders.php?id=${id}`)
        .then((res)=>res.json())//chuyen du lieu sang json
        .then(data=>setOrder(data))
        .catch(err=>console.error("loi khi fetch thuong hieu",err));
    },[id])
  return (
    <div className='p-6 w-full mx-auto'>    
      <h2 className='text-2xl font-bold mb-6 text-center'>chi tiết order </h2>
      <div className='border p-6 rounded shadow bg-white text-center mb-12'>
        {
            order.id?(
                <div className="inner-one">
                    <div className="container">
                        <div className="">id là :{order.id}</div>
                        <div className="">customer id là :{order.customer_id}</div>
                        <div className="">product id là :{order.product_id}</div>
                        <div className="">trang thai  là :{order.status}</div>
                        <div className="">thời gian tạo  là :{order.created_at}</div>
                        <div className="">coupon id  là :{order.coupon_id}</div>
                    </div>
                </div>
            ):(<p>đang tải...</p>)
        }
      </div>
    </div>
  )
}

export default detailOrder
