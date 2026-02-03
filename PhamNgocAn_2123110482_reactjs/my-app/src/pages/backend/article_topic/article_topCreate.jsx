import React, { useState } from 'react'

const article_topCreate = () => {
 const [article,setArticle]=useState([]);
   const handleSubmit=(e)=>{
     e.preventDefault();//ngan chan trinh duyet reload lai trang 
     //gui du lieu toi backend bang fetch post
     fetch("http://localhost/api/article_topic-create.php",{
       method:"POST",
       headers: {
         "Content-Type":"application/json"
       },
       body: JSON.stringify({name:article})
     })
     .then(res=>res.json())
     .then(data =>{
       if(data.success){
         alert("them chu de bai viet thanh cong");
         setArticle('');
       }
       else
       {
         alert("them that bai"+data.message);
       }
     })
     .catch(err=>{
       console.error("loi khi gui du lieu",err);
       alert("da xay ra loi khi them thuong hieu");
     });
   }
   return (
     <>
       <div className="max-w-xl mx-auto bg-white shadow-md p-6 mt-10 rounded-xl">
         <h1 className="text-2xl font-bold text-center text-orange-500 mb-6">Thêm chủ đề bài viết </h1>
       </div>
       <form onSubmit={handleSubmit} className='space-y-4'>
         <div>
           <label className='block text-gray-700 font-medium mb-2'>Tên chủ đề bài viết  </label>
           <input type="text"value={article} onChange={(e)=>setArticle(e.target.value)}
           className='w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400' 
           placeholder="Nhập tên chủ đề bài viết..." required
           />
         </div>
         <button
         type="submit"
         className='bg-green-500 text-white font-semibold px-6 py-2 rounded hover:bg-green-600 transiton'
         >
           Lưu 
         </button>
       </form>
     </>
  )
}

export default article_topCreate
