import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';

const categoryEdit = () => {
   const {id}=useParams();
  const navigate=useNavigate();
    const[category,setCategory]=useState({
        name:'',
    });
    //lay thong tin thuong hieu tu server
    useEffect(()=>{
      fetch(`http://localhost/api/get-categroys.php?id=${id}`)
      .then(res=>res.json())
      .then(data=>{
        setCategory({
          name:data.name,
        });
      })
      .catch((err)=>console.log("loi khi tai du lieu thuong hieu:",err));
    },[id]);
    const handleSubmit=(e)=>{

      e.preventDefault();
      console.log("status khi gui sang api",category.status);
      fetch(`http://localhost/api/update-category.php`,{
        method:'PUT',
        headers:{
          'Content-Type':'application/json',
        },
        body:JSON.stringify({id,...category})
      })
      .then(res=>res.json())
      .then(data=>{
        if(data.success)
        {
          alert("cap nhat thanh cong");
          navigate('/admin/category');//quay lai trang category
        }
        else{
          alert("cap nhat that bai");
        }
      })
      .catch(err=>console.log("loi khi cap nhat thuong hieu",err));
    };
  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold mb-6'>Edit category</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
            <label className='block text-gray-700'>Name</label>
            <input type="text" 
                   className='w-full p-2 border border-gray-300 rounded' 
                   value={category.name}
                   onChange={(e)=>setCategory({...category,name:e.target.value})}/>
        </div>
       
        <button
            type="submit"
            className='bg-blue-500 text-white py-2 px-4 rounded '
            >Cập nhật</button>
      </form>
    </div>
  )
}

export default categoryEdit
