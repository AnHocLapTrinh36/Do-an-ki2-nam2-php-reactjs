import React, { useEffect, useState } from 'react'
import { CgDetailsMore } from 'react-icons/cg';
import { Link } from 'react-router-dom';

const articleList = () => {
  const [article,setArticle]=useState([]);
    useEffect(()=>{
        fetch("http://localhost/api/get-article.php?all")//tuy duong dan noi dat file
        .then((res)=>res.json())//chuyen du lieu json sang doi tuong javascript hoac mang(tuy theo du lieu api tra ve)
        .then((data)=>setArticle(data))
        .catch((err)=>console.error("loi khi fetch bai viet: ",err ));
    },[])
    const handleDelete =(id)=>{ 
        console.log("id truoc khi gui di",id);
        if(window.confirm('Ban co chac muon xoa bai viet nay')){
            fetch("http://localhost/api/delete-art.php",{
                method:'DELETE',
                headers:{
                    'Content-Type': 'application/json',
                },
                body:JSON.stringify({id})
            })
            .then(response=>response.json())
            .then(data=>{
                if(data.success){
                    alert("xoa bai viet thanh cong");
                    setArticle(article.filter(art=>art.id!==id));
                }
                else 
                {
                    alert("xoa bai viet that bai");
                }
            })
            .catch(err=>console.error("loi khi xoa bai viet:",err));
        }
    };
  return (
    <>
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Quản lý bài viết </h1>
                <Link to='/admin/article' className='bg-blue-500 rounded'>+ Thêm bài viết  </Link>
            </div>
        </div>
        <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="min-w-full table-auto">
                <thead className="bg-gray-100 text-left sticky top-0">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">tiêu đề bài viết </th>
                        <th className="p-3">thao tác </th>
                        <th className="p-3">chi tiết  </th>
                    </tr>
                </thead>
                <tbody>    
                    {article.map(art=>(    
                        <tr key={art.id} className='boder-t'>
                            <td className='p-3'>{art.id}</td>
                            <td className='p-3'>{art.title}</td>
                            <td className='p-3 space-x-2' >
                                <Link to={`/admin/article/articleEdit?id=${art.id}`}className="text-blue-600 hover:underline">
                                Sửa
                                </Link>
                                <button onClick={()=>handleDelete(art.id)}
                                className='text-red-600 hover:underline'
                                >Xóa</button>
                            </td>
                            <td className='p-3 text-2xl'>
                            <Link to={`/admin.article/detailArticle?id=${art.id}`}><CgDetailsMore /></Link>

                            </td>
                        </tr>
                    ))}
                    {article.length===0&&(
                        <tr>
                            <td colSpan="4" className='text-center p-4 text-gray-500'>
                                Không có bài viết
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </>
  )
}

export default articleList
