import React, { useState } from 'react'

const brandCreate = () => {
  const [brandName,setBrandName]=useState([]);
  const handleSubmit=(e)=>{
    e.preventDefault();//ngan chan trinh duyet reload lai trang 
    //gui du lieu toi backend bang fetch post
    fetch("http://localhost/api/brand-create.php",{
      method:"POST",
      headers: {
        "Content-Type":"application/json"
      },
      body: JSON.stringify({name:brandName})
    })
    .then(res=>res.json())
    .then(data =>{
      if(data.success){
        alert("them thuong hieu thanh cong");
        setBrandName('');
      }
      else
      {
        alert("them that bai"+data.message);
      }
    })
    .catch(err=>{
      console.error("loi khi gui du lieu",err);
      alert("da xay ra loi khi them thuong hieu");
    });
  }
  return (
    <>
      <div className="max-w-xl mx-auto bg-white shadow-md p-6 mt-10 rounded-xl">
        <h1 className="text-2xl font-bold text-center text-orange-500 mb-6">Thêm thương hiệu </h1>
      </div>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label className='block text-gray-700 font-medium mb-2'>Tên thương hiệu </label>
          <input type="text"value={brandName} onChange={(e)=>setBrandName(e.target.value)}
          className='w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400' 
          placeholder="Nhập tên thương hiệu..." required
          />
        </div>
        <button
        type="submit"
        className='bg-green-500 text-white font-semibold px-6 py-2 rounded hover:bg-green-600 transiton'
        >
          Lưu 
        </button>
      </form>
    </>
  )
}

export default brandCreate
