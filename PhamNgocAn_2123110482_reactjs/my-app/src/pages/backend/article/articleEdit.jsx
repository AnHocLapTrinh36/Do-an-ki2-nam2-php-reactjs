import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';

const articleEdit = () => {
    const[searchParams]=useSearchParams();
    const id=searchParams.get('id');
//   const navigate=useNavigate();
    const[article,setArticle]=useState({
        title:'',
        content:'',
    });
    //lay thong tin thuong hieu tu server
    useEffect(()=>{

      fetch(`http://localhost/api/get-article.php?id=${id}`)
      .then(res=>res.json())
      .then(data=>{
        setArticle({
          title:data.title,
          content:data.content
        });
      })
      .catch((err)=>console.log("loi khi tai du lieu bai viet:",err));
    },[id]);
    const handleSubmit=(e)=>{

      e.preventDefault();
 
      fetch(`http://localhost/api/update-article.php`,{
        method:'PUT',
        headers:{
          'Content-Type':'application/json',
        },
        body:JSON.stringify({id,...article})
      })
      .then(res=>res.json())
      .then(data=>{
        if(data.success)
        {
          alert("cap nhat thanh cong");
        //   navigate('/admin/article');//quay lai trang article
        }
        else{
          alert("cap nhat that bai");
        }
      })
      .catch(err=>console.log("loi khi cap nhat thuong hieu",err));
    };
  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold mb-6'>Edit article</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
            <label className='block text-gray-700'>Title</label>
            <input type="text" 
                   className='w-full p-2 border border-gray-300 rounded' 
                   value={article.title}
                   onChange={(e)=>setArticle({...article,title:e.target.value})}/>
        </div>
        <div>
            <label className='block text-gray-700'>Content</label>
            <input type="text" 
                   className='w-full p-2 border border-gray-300 rounded' 
                   value={article.content}
                   onChange={(e)=>setArticle({...article,content:e.target.value})}/>
        </div>
       
        <button
            type="submit"
            className='bg-blue-500 text-white py-2 px-4 rounded '
            >Cập nhật</button>
      </form>
    </div>
  )
}

export default articleEdit
