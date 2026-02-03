import React, { useEffect, useState } from 'react'
import { CgDetailsMore } from 'react-icons/cg';
import { Link } from 'react-router';

const article_topic = () => {
   const [article_topic,setArticle_topic]=useState([]);
    useEffect(()=>{
        fetch("http://localhost/api/get-article_topic.php")//tuy duong dan noi dat file
        .then((res)=>res.json())//chuyen du lieu json sang doi tuong javascript hoac mang(tuy theo du lieu api tra ve)
        .then((data)=>setArticle_topic(data))
        .catch((err)=>console.error("loi khi fetch san pham: ",err ));
    },[])
    const handleDelete =(id)=>{ 
        console.log("id truoc khi gui di",id);
        if(window.confirm('Ban co chac muon xoa thuong hieu nay')){
            fetch("http://localhost/api/delete-article_order.php",{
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
                    setArticle_topic(article_topic.filter(art=>art.id!==id));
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
                <h1 className="text-2xl font-bold">Quản lý chủ đề bài viết  </h1>
                <Link to='/admin/article_topic/article_topCreate' className='bg-blue-500 rounded'>+ Thêm chủ đề bài viết  </Link>
            </div>
        </div>
        <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="min-w-full table-auto">
                <thead className="bg-gray-100 text-left sticky top-0">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">topic</th>           
                        <th className="p-3">Chi tiết  </th>           
                        <th className="p-3">Cập nhật </th>
                        <th className="p-3">Xóa </th>

                    </tr>
                </thead>
                <tbody>    
                    {article_topic.map(art=>(    
                        <tr key={art.id} className='boder-t'>
                            <td className='p-3'>{art.id}</td>
                            <td className='p-3'>{art.topic}</td>
                            
                            <td className='p-3 text-2xl'>
                            <Link to={`/admin/article_topic/detailArticle_topic?id=${art.id}`}><CgDetailsMore /></Link>
                            </td>
                            <td><Link to={`/admin/article_topic/article_topicEdit?id=${art.id}`}> cập nhật </Link></td>
                            <td className='p-3'onClick={()=>handleDelete(art.id)}> xóa </td>
                        </tr>
                    ))}
                    {article_topic.length===0&&(
                        <tr>
                            <td colSpan="4" className='text-center p-4 text-gray-500'>
                                Không có chủ đề bài viết nào 
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </>
  )
}

export default article_topic
