import React, { useEffect, useState } from 'react'
import { FaArrowLeft, FaSave } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProductCreate = () => {
  //lay brand_id
  const[brand_id,setBrand_id]=useState([]);
  useEffect(()=>{
    fetch("http://localhost/api/get-brands.php")//tuy duong dan noi dat file
    .then((res)=>res.json())//chuyen du lieu dan json
    .then((data)=>setBrand_id(data))
    .cath((err)=>console.error("loi khi fetch id brand",err));
  },[])

  // const [brand,setBrand]=useState([]);
  // const [productName,setProductName]=useState([]);
  // const [price,setPrice]=useState([]);
  // const [brandId,setBrandId]=useState([]);
  // const [imageUrl,setImageUrl]=useState([]);
  const handleChange =(e)=>{
    
  };
  const handleSubmit=(e)=>{
    e.preventDefault();
  };
  return (
   <>
    <form onSubmit={handleSubmit} className='p-6 bg-gray-100 min-h-screen'>
      <h2 className="text-2xl font-bold mb-6 text-orange-300">THÊM SẢN PHẨM</h2>
      <div className="mb-4 flex justify-end gap-2">
        <button type='submit'className='bg-green-600 hover:bg-red-600 text-white px-6 py-2 rounded-xl'>
         <FaSave className='inline' /> Lưu
        </button>
        <Link to="#" className="bg-green-400 hover:bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2">
         <FaArrowLeft /> Thêm mới
        </Link>
      </div>
      <div className="p-4 border border-[#cccccccc] bg-white rounded-xl">
        <div className="flex gap-6">
          <div className="mb-3">
            <label className='block font-medium mb-1'>Tên sản phẩm</label>
             <input type="text"name='name'Change={handleChange} className='p-2 border rounded-xl w-full' />
          </div>
          {/* <div className="mb-3">  
            <label className='block font-medium mb-1'>Chi tiết sản phẩm </label>
             <textarea name='detail'value={form.detail} onChange={handleChange} className='p-2 border rounded-xl w-full' />
          </div>
          <div className="mb-3">
            <label className='block font-medium mb-1'>Mô tả</label>
             <textarea name='description'value={form.description} onChange={handleChange} className='p-2 border rounded-xl w-full' />
          </div> */}

          <div className="grid grid-cols-3 gap-6">
            {/* <div className="mb-3">
              <div className="block font-medium mb-1">Số lượng </div>
              <input type="number"name="qty"value={form.qty} onChange={handleChange}/>
            </div> */}
            <div className="mb-3">
              <div className="block font-medium mb-1">Giá bán </div>
              <input type="number"name="price_by" onChange={handleChange}/>
            </div>
            {/* <div className="mb-3">
              <div className="block font-medium mb-1">Giá khuyễn mãi </div>
              <input type="number"name="price_sale"value={form.price_sale} onChange={handleChange}/>
            </div> */}
          </div>
        </div>
        <div className="basis-3/12">
          {/* <div className="mb-3">
            <label className='block font-medium mb-1'>Danh mục </label>
            <select name="category_id" value={form.category_id} onChange={handleChange} className='p-2 border rounded-xl w-full'>
              <option value=''>Chọn danh mục </option>
              {
                categories.map((cat)=>(
                  <option key={cat.id}value={cat.id}> {cat.name}</option>
                ))
              }
            </select>
          </div> */}

          <div className="mb-3">
            <label className='block font-medium mb-1'>Thương hiệu  </label>
            <select name="brand_id" value={brand_id.id} onChange={handleChange} className='p-2 border rounded-xl w-full'>
              <option value=''>Chọn thương hiệu  </option>
              {
                brand_id.map((brand)=>(
                  <option key={brand.id}value={brand.id}> {brand.name}</option>
                ))
              }
            </select>
          </div>
          
          <div className="mb-3">
            <label className='block font-medium mb-1'>Hình ảnh </label>
            <input type="file"name="thumbnail" onChange={handleChange} className='p-2 border rounded-xl w-full' />
          </div>

          {/* <div className="mb-3">
            <label className='block font-medium mb-1'>Trạng thái</label>
            <select name="status" value={form.status}onChange={handleChange} className='p-2 border rounded-xl w-full'>
              <option value={1}>Hiện </option>
              <option value={0}>Ẩn</option>
            </select>
          </div> */}
        </div>
      </div>
    </form>
   </>
  )
}

export default ProductCreate
