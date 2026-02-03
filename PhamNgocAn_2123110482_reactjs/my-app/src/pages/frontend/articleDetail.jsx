import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom';


const articleDetail = () => {
    const[article,setArticle]=useState({});
    const[articleTwo,setArticleTwo]=useState([]);
    const [SearchParams]=useSearchParams();
    const id=SearchParams.get('id');
    useEffect(()=>{
        fetch(`http://localhost/api/get-article.php?id=${id}`)
        .then((res)=>res.json())
        .then(data=>setArticle(data))
        .catch((err)=>console.error("loi khi fetch du lieu",err))
        //---------------
        fetch("http://localhost/api/get-article.php?article")
        .then(res=>res.json())
        .then(data=>setArticleTwo(data))
        .catch((err)=>console.log("loi khi fetch danh sach bai viet moi nhat",err))
    },[id])
  return (
    <div className='container mx-auto px-4 py-8'>
      <div className="inner-one bg-white rounder-lg shadow-md p-6">
        {

                <div className="inner-title mb-6 border-b border-gray-200 pb-4">
                    <h1 className='text-3xl font-bold text-gray-800 mb-4 text-center'>{article.title}</h1>
                    <p className='text-gray-700 '>{article.content}</p>
                </div>
        }
        <div className="inner-two">
            {
                articleTwo.map(art=>(
                    <Link to={`/article_show/articleDetail?id=${art.id}`}className="article">
                        {art.title}
                    </Link>
                ))
            }
        </div>
      </div>
    </div>
  )
}

export default articleDetail
