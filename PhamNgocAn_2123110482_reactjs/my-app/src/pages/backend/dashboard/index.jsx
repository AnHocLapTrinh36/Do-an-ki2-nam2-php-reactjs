import React, { useEffect, useState } from 'react'

const HomeAdmin = () => {
    const [orders, setOrders]=useState([]);
    useEffect(()=>{
      fetch("http://localhost/api/get-orders.php")//gui mot request den dia hi php backend goi den get-products.php
      .then((res)=>res.json())//chuyen du lieu san json
      .then((data)=>setOrders(data))
      .catch((err)=>console.error("loi khi fetch san pham: ",err));
    },[]);
    return (
      <>
      <div className="p-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-600 text-white p-6 rounded-lg text-center">Đơn hàng: </div>
          <div className="bg-green-600 text-white p-6 rounded-lg text-center">Sản phẩm: </div>
          <div className="bg-yellow-600 text-white p-6 rounded-lg text-center">Khách hàng: </div>
          <div className="bg-red-600 text-white p-6 rounded-lg text-center">Doanh thu:</div>
        </div>
      </div>

      <div className=" bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold">Đơn hàng gần đây </h3>
        <div className="max-h-[150px] overflow-auto">
        <table className="w-full  border-collapse border border-gray-200">
          <thead className='sticky top-0 bg-gray-100'>
            <tr className="bg-gray-400">
              <th className="border p-2">ID</th>
              <th className="border p-2">Khách hàng</th>
              <th className="border p-2">Sản phẩm</th>
              <th className="border p-2">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order=>(
            <tr>
              <td className='border p-2'>{order.id}</td>
              <td className='border p-2'>{order.customers_id}</td>
              <td className='border p-2'>{order.product_id}</td>
              <td className='border p-2'>{order.status}</td>
            </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
      </>
    )  
}

export default HomeAdmin
