import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const brandEdit = () => {
  const {id}=useParams();
  const navigate=useNavigate();
    const[brand,setBrand]=useState({
        name:'',
        status:'Hiển thị',
    });
    //lay thong tin thuong hieu tu server
    useEffect(()=>{
      fetch(`http://localhost/api/get-brands.php?id=${id}`)
      .then(res=>res.json())
      .then(data=>{
        setBrand({
          name:data.name,
          status:data.status
        });
      })
      .catch((err)=>console.log("loi khi tai du lieu thuong hieu:",err));
    },[id]);
    const handleSubmit=(e)=>{

      e.preventDefault();
      console.log("status khi gui sang api",brand.status);
      fetch(`http://localhost/api/update-brand.php`,{
        method:'PUT',
        headers:{
          'Content-Type':'application/json',
        },
        body:JSON.stringify({id,...brand})
      })
      .then(res=>res.json())
      .then(data=>{
        if(data.success)
        {
          alert("cap nhat thanh cong");
          navigate('/admin/brand');//quay lai trang brand
        }
        else{
          alert("cap nhat that bai");
        }
      })
      .catch(err=>console.log("loi khi cap nhat thuong hieu",err));
    };
  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold mb-6'>Edit Brand</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
            <label className='block text-gray-700'>Name</label>
            <input type="text" 
                   className='w-full p-2 border border-gray-300 rounded' 
                   value={brand.name}
                   onChange={(e)=>setBrand({...brand,name:e.target.value})}/>
        </div>
        <div>
            <label className='block text-gray-700' >Status</label>
            <select className='w-full p-2 border border-gray-300 rounded'
                    value={brand.status}
                    onChange={(e)=>setBrand({...brand,status:e.target.value})}>
                <option value='abc'>Chọn </option>
                <option value='Hiển thị'>Hiển thị </option>
                <option value='Ẩn'>Ẩn</option>
            </select>
        </div>
        <button
            type="submit"
            className='bg-blue-500 text-white py-2 px-4 rounded '
            >Cập nhật</button>
      </form>
    </div>
  )
}

export default brandEdit
