import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';

const detailArticle = () => {
   const [article,setArticle]=useState({});
    const [searchParams]=useSearchParams();
    const id= searchParams.get("id");
    useEffect(()=>{
        fetch(`http://localhost/api/get-article.php?id=${id}`)
        .then((res)=>res.json())//chuyen du lieu sang json
        .then(data=>setArticle(data))
        .catch(err=>console.error("loi khi fetch bai viet ",err));
    },[id])
  return (
    <div className='p-6 w-full mx-auto'>
      <h2 className='text-2xl font-bold mb-6 text-center'>chi tiết bài viết </h2>
      <div className='border p-6 rounded shadow bg-white text-center mb-12'>
        {
            article.id?(
                <div className="inner-one">
                    <div className="container">
                        <div className="">Id bài viết là :{article.id}</div>
                        <div className="">Tiêu đề là :{article.title}</div>
                        <div className="">Nội dung  là :{article.content}</div>
                        <div className="">thời gian tạo  là :{article.created_at}</div>
                    </div>
                </div>
            ):(<p>đang tải...</p>)
        }
      </div>
    </div>
  )
}

export default detailArticle
