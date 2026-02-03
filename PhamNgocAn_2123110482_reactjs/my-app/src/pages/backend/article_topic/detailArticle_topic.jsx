import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';

const detailArticle_topic = () => {
  const [article_topic,setArticle_topic]=useState({});
    const [searchParams]=useSearchParams();
    const id= searchParams.get("id");
    useEffect(()=>{
        fetch(`http://localhost/api/get-article_topic.php?id=${id}`)
        .then((res)=>res.json())//chuyen du lieu sang json
        .then(data=>setArticle_topic(data))
        .catch(err=>console.error("loi khi fetch chu de bai viet",err));
    },[id])
  return (
    <div className='p-6 w-full mx-auto'>
      <h2 className='text-2xl font-bold mb-6 text-center'>chi tiết chủ đề bài viết  </h2>
      <div className='border p-6 rounded shadow bg-white text-center mb-12'>
        {
            article_topic.id?(
                <div className="inner-one">
                    <div className="container">
                        <div className="">id  là :{article_topic.id}</div>
                        <div className="">topic  là :{article_topic.topic}</div>
                        <div className="">thời gian tạo chủ đề bài viết là :{article_topic.created_at}</div>
                    </div>
                </div>
            ):(<p>đang tải...</p>)
        }
      </div>
    </div>
  )
}

export default detailArticle_topic
