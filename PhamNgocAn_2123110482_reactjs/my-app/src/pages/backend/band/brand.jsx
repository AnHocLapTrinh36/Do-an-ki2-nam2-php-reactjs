import React, { useEffect, useState } from 'react'
import { CgDetailsMore } from 'react-icons/cg';
import { Link } from 'react-router-dom';


const brand = () => {
    const [brands,setBrands]=useState([]);
    useEffect(()=>{
        fetch("http://localhost/api/get-brands.php")//tuy duong dan noi dat file
        .then((res)=>res.json())//chuyen du lieu json sang doi tuong javascript hoac mang(tuy theo du lieu api tra ve)
        .then((data)=>setBrands(data))
        .catch((err)=>console.error("loi khi fetch san pham: ",err ));
    },[])
    const handleDelete =(id)=>{ 
        console.log("id truoc khi gui di",id);
        if(window.confirm('Ban co chac muon xoa thuong hieu nay')){
            fetch("http://localhost/api/delete-brand.php",{
                method:'DELETE',
                headers:{
                    'Content-Type': 'application/json',
                },
                body:JSON.stringify({id})
            })
            .then(response=>response.json())
            .then(data=>{
                if(data.success){
                    alert("xoa ten thuong hieu thanh cong");
                    setBrands(brands.filter(brand=>brand.id!==id));
                }
                else 
                {
                    alert("xoa ten thuong hieu that bai");
                }
            })
            .catch(err=>console.error("loi khi xoa thuong hieu:",err));
        }
    };
  return (
    <>
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Quản lý thương hiệu </h1>
                <Link to='/admin/band/brandCreate' className='bg-blue-500 rounded'>+ Thêm thương hiệu </Link>
            </div>
        </div>
        <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="min-w-full table-auto">
                <thead className="bg-gray-100 text-left sticky top-0">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">Tên thương hiệu</th>
                        <th className="p-3">Trạng thái </th>
                        <th className="p-3">Hành động </th>
                        <th className='p-3'>Chi tiết </th>
                    </tr>
                </thead>
                <tbody>    
                    {brands.map(brand=>(    
                        <tr key={brand.id} className='boder-t'>
                            <td className='p-3'>{brand.id}</td>
                            <td className='p-3'>{brand.name}</td>
                            <td className={`p-3 ${brand.status ==='Hiển thị'? 'text-green-600':'text-red-600'}`}>{brand.status}</td>
                            <td className='p-3 space-x-2' >
                                <Link to={`/admin/band/brandEdit/${brand.id}`}className="text-blue-600 hover:underline">
                                Sửa
                                </Link>
                                <button onClick={()=>handleDelete(brand.id)}
                                className='text-red-600 hover:underline'
                                >Xóa</button>
                            </td>
                            <td className='p-3 text-2xl'>
                            <Link to={`/admin/detailBrand?id=${brand.id}`}><CgDetailsMore /></Link>
                            </td>
                        </tr>
                    ))}
                    {brands.length===0&&(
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

export default brand
