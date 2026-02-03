import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

const article_topicEdit = () => {
    const[searchParams]=useSearchParams();
  const id=searchParams.get('id');
//   const navigate=useNavigate();
    const[article_topic,setArticle_topic]=useState({
        name:'',
    });
    //lay thong tin thuong hieu tu server
    useEffect(()=>{
      fetch(`http://localhost/api/get-article_topic.php?id=${id}`)
      .then(res=>res.json())
      .then(data=>{
        setArticle_topic({
          name:data.topic,

        });
      })
      .catch((err)=>console.log("loi khi tai du lieu thuong hieu:",err));
    },[id]);
    const handleSubmit=(e)=>{

      e.preventDefault();
      fetch(`http://localhost/api/update-article_topic.php`,{
        method:'PUT',
        headers:{
          'Content-Type':'application/json',
        },
        body:JSON.stringify({id,...article_topic})
      })
      .then(res=>res.json())
      .then(data=>{
        if(data.success)
        {
          alert("cap nhat thanh cong");
        //   navigate('/admin/article_topic');//quay lai trang article_topic
        }
        else{
          alert("cap nhat that bai");
        }
      })
      .catch(err=>console.log("loi khi cap nhat chu de bai viet",err));
    };
  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold mb-6'>Edit article_topic</h1>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
            <label className='block text-gray-700'>Name</label>
            <input type="text" 
                   className='w-full p-2 border border-gray-300 rounded' 
                   value={article_topic.name}
                   onChange={(e)=>setArticle_topic({...article_topic,name:e.target.value})}/>
        </div>
        
        <button
            type="submit"
            className='bg-blue-500 text-white py-2 px-4 rounded '
            >Cập nhật</button>
      </form>
    </div>
  )
}

export default article_topicEdit
