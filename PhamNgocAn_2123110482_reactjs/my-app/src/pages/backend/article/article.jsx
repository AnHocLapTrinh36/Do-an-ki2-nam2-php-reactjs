import React, { useState } from 'react'
import "./styles.css"
const article = () => {
    const [content,setContent]=useState("");
    const[title,setTitle]=useState("");
    const handleSubmit=(e)=>{
        e.preventDefault();//ngan chan trinh reload lai trang
        fetch("http://localhost/api/article.php",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({title:title,content:content})
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.success){
                console.log("ok");
                setContent("");
                setTitle("");
            }
            else
            {
                console.log("no ok");
            }
        })
        .catch(err=>{
            console.error("loi khi du lieu",err);
        });
    }
  return (
    <div className='add-post-container'>
        <h2>Thêm Bài Viết Mới </h2>
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="title">Tiêu đề </label>
                <input type="text"
                    id="title"
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                    placeholder="Nhập tiêu đề bài viết"
                    required
                 />
            </div>
            <div className="form-group">
                <label htmlFor="content">Nội dung</label>
                <textarea type="text" 
                    id="content"
                    value={content}
                    onChange={(e)=>setContent(e.target.value)}
                    placeholder='Nhập nội dung bài viết'
                    required/>
            </div>
            <button type='submit'>Đăng bài </button>
        </form>
    </div>
  )
}

export default article
