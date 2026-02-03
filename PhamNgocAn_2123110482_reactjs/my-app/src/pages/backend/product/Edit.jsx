import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';
import Customers from './Customers';

const Edit = () => {
  const {id}=useParams();//lay id tu url
  const navigate=useNavigate(); // dung de dieu huong sau khi luu thay doi 
  
  //State de luu thong tin khach hang
  const [customer,setCustomer]=useState({
    name:'',
    email:'',
    phone:'',
    status:'Hoạt động',//mac dinh la trang thai hoat dong
  });

  //Effect de tai du lieu khach hang tu API khi trang duoc load
  useEffect(()=>{//la mot hook trong react de xu ly cac tac vu phu nhu: goi api,lang nghe su kien, thiet lap timer, cap nhat dom truc tiep(o truong hop nay goi api)
    const fetchCustomer=async()=>{//dung de lay du lieu cua khach hang tu mot nguon nao do 
    const response = await fetch(`/api/customers/${id}`);//cho phan hoi 
    const data =await response.json();//chuyen phan hoi thanh json
    setCustomer(data);//de du lieu luu vao state
    };
    fetchCustomer();
  },[id]);//id thay doi moi chay lai 

  //xu ly su kien khi nguoi dung thay doi thong tin
  const handleChange=(e)=>{
    //lay ra cac thuoc tinh tu doi tuong e.target
    //e.target la element ma nguoi dung dang tuong tac vd o input
    //name la ten truong input vd name, email,phone
    //value la gia tri nguoi dung nhap vao o input do 
    const {name,value}=e.target;
    setCustimer((prev)=>({...prev,[name]:value}));//cap nhat state cho customers
  };

  //xu ly su kien khi nguoi dung nhan nut luu
  const handleSubmit =async (e)=>{
    e.preventDefault();
    //gui yeu ca PUT de cap nhat thong tin khach hang
    await fetch(`api/customers/${id}`,{
      method:'PUT',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(customer),
    });

    //dieu huong ve trang danh sach khach hang sau khi luu
    navigate('/admin/customers')
  }
  return (
    <>
    <form onSubmit={handleSubmit} className="p-4 max-w-xl mx-auto">
      <h2 className="text-xl">Chỉnh sửa khách hàng</h2>

      <input 
        className="w-full p-2 border mb-3"
        type="text" 
        name="name" 
        value={customer.name} 
        onChange={handleChange} 
        placeholder="Họ và tên"
        required
        />
      <input 
        className="w-full p-2 border mb-3"
        type="email" 
        name="email" 
        value={customer.eamil} 
        onChange={handleChange} 
        placeholder="Email"
        required
        />
      <input 
        className="w-full p-2 border mb-3"
        type="text" 
        name="phone" 
        value={customer.phine} 
        onChange={handleChange} 
        placeholder="Số điện thoại"
        required
        />
      <select
        name="status"
        value={Customers.status}
        onChange={handleChange}
        className="w-full p-2 border mb-3"
        >
        <option value="Hoạt động">Hoạt động</option>
        <option value="Bị khóa">Bị khóa</option>
      </select>
      <button
         type='submit'
         className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
         >
        Lưu thay đổi
      </button>
    </form>
    </>
  )
}

export default Edit
