import React, { useEffect, useState } from 'react'


const Customers = () => {
    const [customers,setCustomers]=useState([]);
    useEffect(()=>{
        fetch("http://localhost/api/get-customers.php")
        .then((res)=>res.json())//chuyen du lieu san json
        .then((data)=>setCustomers(data))//set du lieu cho customers
        .catch((err)=>console.error("loi khi fetch customers: ",err));
    },[]);
    const HandleProcessCustomer=(id)=>{
        fetch("http://localhost/api/customer-delete.php",{
            method:"POST",
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify({
                id:id
            })
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.success)
            {
                alert("xoa thanh cong");
            }
            else{
                alert("xoa that bai");
            }
        })
        .catch(err=>console.error("khong the ket noi voi api :",err));
    };
  return (
   <>
   <div className="p-6">
    <h1 className="text-2xl font-bold mb-4">Danh sách khách hàng</h1>
    <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow border-1">
            <thead className="bg-gray-100 text-left sticky top-0">
                <tr>
                    <th className="p-3">Tên</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">SĐT</th>
                    <th className="p-3">Trạng thái</th>
                    <th className="p-3">Đơn hàng</th>
                    <th className="p-3">Tổng chi tiêu</th>
                    <th className="p-3">Hành động</th>
                </tr>
            </thead>
            <tbody>
                {
                    customers.map((customer)=>(
                        <tr key={customer.id}className="border-t hover:bg-gray-50">
                            <td className='p-3 font-medium'>{customer.name}</td>
                            <td className='p-3'>{customer.email}</td>
                            <td className='p-3'>{customer.phone}</td>
                            <td className={`p-3 ${customer.status==='Hoạt động'?'text-green-600':'text-red-600'}`}>{customer.status}</td>
                            <td className='p-3'>{customer.orders_count}</td>
                            <td className='p-3'>{customer.total_spent}</td>
                            <td className='text-center'>    <button onClick={()=>HandleProcessCustomer(customer.id)} className='bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm'>
                                    Xóa 
                                    </button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
   </div>
   </>
  )
}

export default Customers
