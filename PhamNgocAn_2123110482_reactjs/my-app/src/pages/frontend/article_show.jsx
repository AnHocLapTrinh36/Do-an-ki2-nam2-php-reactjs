import React, { useEffect, useState } from "react";
import { FaArrowAltCircleRight, FaArrowCircleLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./home/style3.css";
const article_show = () => {
  const [article, SetArticle] = useState([]);
  const [n, setN] = useState(1);
  const [page,setPage]=useState(1);
  const soLuongPage = (n + 2) / 3;
  useEffect(() => {
    // alert("toi dang o use Effect");
    fetch(`http://localhost/api/get-article.php?page=${page}`)
      .then((res) => res.json())
      .then((data) => SetArticle(data))
      .catch((err) => console.error("loi khi fetch du lieu: ", err));
    //----------
    fetch(`http://localhost/api/get-page-article.php`)
      .then((res) => res.json())
      .then((data) => setN(parseInt(data.total)))
      .catch((err) => console.error("loi khi fetch n", err));
  }, [page]);
  const handlePage=(e)=>{
    if(e>soLuongPage)
    {
        setPage(1);
    }
    else if(e < 0)
    {
        setPage(soLuongPage);
    }
    else{
        setPage(e);
    }
    fetch(`http://localhost/api/get-article.php?page=${e}`)
    .then(res=>res.json())
    .then(data=>SetArticle(data))
    .catch(err=>console.error("loi khi fectch bai viet theo trang",err));
  }
  return (
    <div className="container">
      <div className="flex justify-center">
        {article.length > 0 ? ( 
          article.map((art) => (
            <div className="flex justify-center p-6 border" key={art.id}>
              <div className="text-center m-5">
                <Link to={`/article_show/articleDetail?id=${art.id}`} className="text-2xl font-bold mb-4">
                  {art.title}
                </Link>
                <br />
                {/* <p className='text-lg'>{article.content}</p> */}
              </div>
            </div>
          ))
        ) : (
          <p>Loading....</p>
        )}
      </div>
      <div className="inner-two">
        
            {
                page>1 &&(
                    <button onClick={()=>handlePage(page-1)}className="nut-left"><FaArrowCircleLeft /></button>
                )
            }
            
            {
                 [...Array(3)].map((_,idx)=>{
                        const i=page +idx;
                        // alert("vong for vong "+idx+"va i bang "+i+" so luong page"+soLuongPage);
                        
                        if(i<=soLuongPage)
                        {
                            // alert("ok"+"i = "+i);
                            return(
                                <button 
                                key={i}
                                onClick={()=>handlePage(i)}
                                className={`nut ${i===page?'active':''}`}
                                >
                                    {i}
                                </button>
                            )
                        }
                    
                            return null;
                        
                  })
            }
            {page+2<soLuongPage &&(
                <button onClick={()=>handlePage(page+3)}className="nut-right "><FaArrowAltCircleRight /></button>
            )}
     
      </div>
    </div>
  );
};

export default article_show;
