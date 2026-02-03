import React, { useEffect, useState } from 'react'
import { MdDelete, MdEdit } from 'react-icons/md';
import { Link } from 'react-router-dom';
import config from "../../../config";
import { CgDetailsMore } from 'react-icons/cg';
const ProductList = () => {
   const [products, setProducts] = useState([]);
   
   useEffect(()=>{
    fetch("http://localhost/api/get-products.php")//tuy duong dan noi dat file
    .then((res)=>res.json())//chuyen du lieu sang json
    .then((data)=>setProducts(data))
    .catch((err)=>console.error("loi khi fetch san pham :",err));
   },[])
   //ham xoa san pham
   const handleDelete=(id)=>{
    if(window.confirm('ban co chac muon xoa san pham nay'))
    {
      fetch("http://localhost/api/delete-product.php",{
        method:'DELETE',
        headers:{
          'Content-Type': 'application/json',
        },
        body:JSON.stringify({id})
      })
      .then(response=>response.json())
      .then(data=>{
        if(data.success){
          alert("xoa san pham thanh cong");
          setProducts(products.filter(products=>products.id!==id));
        }
        else
        {
          alert("xoa san pham that bai");
        }
      })
      .catch(err=>console.error("loi khi xoa san pham",err));
    }
   };
   //ham chinh sua san pham 
  //  const handleEdit=(id)=>{
  //   alert(`chinh sua san pham co id laL ${id}`);
  //  };
  return (
  <>
    <div className="p-6">
      <div className="tmp flex relative">
      <h2 className="text-xl font-bold mb-4">Danh sách sản phẩm</h2>
      <Link to='/admin/product/create' className="add-btn bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 absolute right-0">Thêm</Link>
      </div>
      <div className="max-h-[300px] overflow-auto"></div>
      <table className="w-full border-collapse border border-gray-200">
        <thead className='sticky top-0'>
          <tr className="bg-gray-400 ">
            <th className="border p-2">Ảnh</th>
            <th className="border p-2">Tên sản phẩm</th>
            <th className="border p-2">Thương hiệu</th>
            <th className="border p-2">Giá</th>
            <th className="border p-2">Chỉnh sửa</th>
            <th className='border p-2'>Chi tiết </th>
          </tr>
        </thead>
        <tbody>
          {
            products.map((product)=>(
              <tr key={product.id}>
                <td className='border p-2 text-center'>
                  <img src={`${config.imageBaseURL}${product.imageUrl} `} alt=""className='w-16 h-16 object-cover mx-auto' />
                </td>
                <td className="border p-2">{product.name}</td>
                <td className="border p-2">{product.brand}</td>
                <td className="border p-2">{product.price.toLocaleString()}VND</td>
                <td className='border p-2 text-center'>
                  <Link to={`/admin/product/create?id=${product.id}`} className=' text-blue-500 hover:text-blue-700 mr-2 inline-block'><MdEdit className='text-2xl'/> </Link>
                  <button onClick={()=>handleDelete(product.id)} className='text-red-500 hover:text-red-700'><MdDelete className='text-2xl' /> </button>
                </td>
                <td className='border p-2 text-center text-2xl mx-auto'> <Link to={`/admin/product/productDetail?id=${product.id}`}><CgDetailsMore /></Link>  </td>
              </tr>
            ))  
          }
        </tbody>
      </table>
    </div>
  </>
  )
}

export default ProductList
