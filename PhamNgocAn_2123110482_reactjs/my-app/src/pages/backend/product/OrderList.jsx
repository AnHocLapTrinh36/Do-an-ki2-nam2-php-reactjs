import React, { useEffect, useState } from 'react'
import { FaBars } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { Link } from 'react-router';

const OrderList = () => {
  const [orders,setOrders]=useState([]);
  useEffect(()=>{
    fetch("http://localhost/api/get-orders.php")//gui request xuong backend. no se goi file get-orders
    .then((res)=>res.json())//chuyen du lieu san json
    .then((data)=>setOrders(data))
    .catch((err)=>console.error("loi khi fetch san pham:",err));
  },[])
  const handleStatusChange =(id,newStatus)=>{
    setOrders(prev=>
      prev.map(order=>
        order.id===id ? {...order,status:newStatus}:order
      )
    );
  };
  const handleProcessOrder=(id)=>{
    const order=orders.find(o=>o.id===id);
    if(!order)
      return;
    fetch("http://localhost/api/order-edit-status.php",{
      method:"POST",
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify({
        id:order.id,
        status:order.status
      })      
      })
      .then(res=>res.json())
      .then(data=>{
        if(data.success)
        {
          alert("cap nhat trang thai thanh cong ");
        }
        else
        {
          alert("cap nhat trang thai that bai");
        }
      })
      .catch(err=>console.error("loi khi cap nhat trang thai:",err));
  };
   const handleDelete =(id)=>{ 
        console.log("id truoc khi gui di",id);
        if(window.confirm('Ban co chac muon xoa don hang  nay')){
            fetch("http://localhost/api/delete-order.php",{
                method:'DELETE',
                headers:{
                    'Content-Type': 'application/json',
                },
                body:JSON.stringify({id})
            })
            .then(response=>response.json())
            .then(data=>{
                if(data.success){
                    alert("xoa don hang  thanh cong");
                    setOrders(orders.filter(order=>order.id!==id));
                }
                else 
                {
                    alert("xoa don hang that bai");
                }
            })
            .catch(err=>console.error("loi khi xoa don hang:",err));
        }
    };
  return (
    <>  
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Quản lí đơn hàng</h1>
      <div className="overflow-auto  max-h-80 bg-white shadow-lg rounded-lg">
        <table className="w-full table-auto border-collapse">
          <thead className='bg-gray-100'>
            <tr>
              <th className='border p-4 text-left'>ID đơn hàng</th>
              <th className='border p-4 text-left'>Khách hàng</th>
              <th className='border p-4 text-left'>Sản phẩm</th>
              <th className='border p-4 text-left'>Trạng thái</th>
              <th className='border p-4 text-left'>Chi tiết </th>
              <th className='border p-4 text-left'>Xóa </th>
              <th className='border p-4 text-left'>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order=>(
              <tr key={order.id}>
                <td className='border p-4'>{order.id}</td>
                <td className='border p-4'>{order.customer_id}</td>
                <td className='border p-4'>{order.product_id}</td>
                <td className='border p-4'>
                  <select
                  value={order.status}
                  onChange={(e)=>handleStatusChange(order.id,e.target.value)}
                  className='p-2 border rounded'
                  >
                    <option value="Chờ xử lý">Chờ xử lý</option>
                    <option value="Đang giao">Đang giao</option>
                    <option value="Đã giao">Đã giao</option>
                    <option value="Hủy">Đã hủy</option>
                  </select>
                </td>
                <td className='border p-4 text-4xl'>
                  <Link to={`/admin/order/detailOrder?id=${order.id}`}> <FaBars /></Link>
                 
                  </td>
                <td className='border p-4 text-4xl'>
                  <button onClick={()=>handleDelete(order.id)}> <MdDelete /></button>
             
                  </td>
                <td className="border p-4">
                  <button onClick={()=>handleProcessOrder(order.id)}
                    className='bg-blue-500 text-white py-1 px-4 rounded'>
                    Xử lý
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </>
  )
}

export default OrderList
