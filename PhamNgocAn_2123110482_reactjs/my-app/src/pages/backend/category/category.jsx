import React, { useEffect, useState } from 'react'
import { CgDetailsMore } from 'react-icons/cg';
import { Link } from 'react-router-dom';

const category = () => {
    const [categorys,setCategorys]=useState([]);
    useEffect(()=>{
        fetch("http://localhost/api/get-categroys.php")
        .then((res)=>res.json())
        .then(data=>setCategorys(data))
        .catch((err)=>console.error("loi khi fetch category:",err));
    },[])
    const handleDelete =(id)=>{ 
        console.log("id truoc khi gui di",id);
        if(window.confirm('Ban co chac muon xoa thuong hieu nay')){
            fetch("http://localhost/api/delete-category.php",{
                method:'DELETE',
                headers:{
                    'Content-Type': 'application/json',
                },
                body:JSON.stringify({id})
            })
            .then(response=>response.json())
            .then(data=>{
                if(data.success){
                    alert("xoa danh muc thanh cong");
                    setCategorys(categorys.filter(cate=>cate.id!==id));
                }
                else 
                {
                    alert("xoa danh muc that bai");
                }
            })
            .catch(err=>console.error("loi khi xoa danh muc:",err));
        }
    };
  return (
   <>
           <div className="p-6">
               <div className="flex justify-between items-center mb-6">
                   <h1 className="text-2xl font-bold">Quản lý danh muc </h1>
                   <Link to='/admin/categoty/categoryCreate' className='bg-blue-500 rounded'>+ Thêm danh mục  </Link>
               </div>
           </div>
           <div className="bg-white rounded-xl shadow overflow-x-auto">
               <table className="min-w-full table-auto">
                   <thead className="bg-gray-100 text-left sticky top-0">
                       <tr>
                           <th className="p-3">ID</th>
                           <th className="p-3">Tên danh mục </th>
                           <th className="p-3">Ngày tạo  </th>
                           <th className="p-3">Hành động </th>
                           <th className='p-3'>Chi tiết </th>
                       </tr>
                   </thead>
                   <tbody>    
                       {categorys.map(category=>(    
                           <tr key={category.id} className='boder-t'>
                               <td className='p-3'>{category.id}</td>
                               <td className='p-3'>{category.name}</td>
                               <td className='p-3'>{category.created_at}</td>
                               <td className='p-3 space-x-2' >
                                   <Link to={`/admin/category/categoryEdit/${category.id}`}className="text-blue-600 hover:underline">
                                   Sửa
                                   </Link>
                                   <button onClick={()=>handleDelete(category.id)}
                                   className='text-red-600 hover:underline'
                                   >Xóa</button>
                               </td>
                               <td className='p-3 text-2xl'>
                               <Link to={`/admin/category/categoryDetail?id=${category.id}`}><CgDetailsMore /></Link>
                               </td>
                           </tr>
                       ))}
                       {categorys.length===0&&(
                           <tr>
                               <td colSpan="4" className='text-center p-4 text-gray-500'>
                                   Không có thương hiệu nào 
                               </td>
                           </tr>
                       )}
                   </tbody>
               </table>
           </div>
       </>
  )
}

export default category
