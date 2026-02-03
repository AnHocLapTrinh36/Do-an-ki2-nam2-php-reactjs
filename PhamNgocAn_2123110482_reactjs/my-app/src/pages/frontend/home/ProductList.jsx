  import React, { useEffect, useState } from 'react'
  import "./style3.css";
  import config from '../../../config';
  import { FaArrowAltCircleRight, FaArrowCircleLeft, FaBars } from 'react-icons/fa';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { Link, useNavigate } from 'react-router';
  const ProductList = () => {
      const [products,setProducts]=useState([]);
      const navigate=useNavigate();
      const [page,setPage]=useState(1);
      const [n,setN]=useState(1);
      const soLuongPage=(n+7)/8; // so luong trang co the phan
      const [categorys,setCategorys]=useState([]);
      const [byProduct,setByProduct]=useState({
        name:'',
        price_by:'',
        brand_id:'',
      })
      // const soLuongPage= Math.ceil(n/ 8);
      const fetchProducts=(currentPage)=>{
        fetch(`http://localhost/api/get-products.php?page=${currentPage}`)
          .then((res)=>res.json())
          .then((data)=>{
                setProducts(data)
                // alert("dang o fetchProducts gia tri currentPage "+currentPage);
              }
            )
          .catch((err)=>console.error("loi khi fetch san pham:",err));
      }
      useEffect(()=>{
          fetchProducts(page);
          //---------
          fetch(`http://localhost/api/get-page-products.php?`)
          .then((res)=>res.json())
          .then((data)=>{
                // alert("so luong hang trong bang "+ data.total);
              
                // alert("so luong page khi da xu li "+soLuongPage);
                setN(parseInt(data.total))
                // alert("gia tri cua n la: "+n);
              }
            )
          .catch((err)=>console.error("loi khi fetch san pham:",err));
      },[page])
      useEffect(()=>{
        if(byProduct.name !=='')
        {
          handleSubmit();
        }
      },[byProduct])
      useEffect(()=>{
        fetch("http://localhost/api/get-categroys.php")
        .then(res=>res.json())//chuyen du lieu json sang object javaScript
        .then((data)=>setCategorys(data))
        .catch((err)=>console.error("loi khi fecth danh muc",err));
      },[])
      const handlePage=(p)=>{
      if(p>=1&&p<=soLuongPage)
      {
        setPage(p);
      }
      }
      const handleSubmit=()=>{
        
        if(!config.okUser)
        {
          alert("vui long dang  nhap");
          navigate("/login?user=1");
        }
        fetch("http://localhost/api/by-product.php",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body: JSON.stringify(byProduct)
        })
        .then(res=>res.json())
        .then(data=>{
          if(data.success)
          {
            console.log("thanh cong");
          }
          else
          {
            console.log("that bai");
          }
        })
        .catch(err=>console.log("loi khi fecth du lieu",err));
      }
    return (
      <div className='ProductContainer'>
          <div className="inner-one">
            { products.map((product)=>(
                  <div className="product"key={product.id}>
                  <div className="inner-image">
                  <img src={`${config.imageBaseURL}${product.imageUrl}`} alt="" />
                  </div>
                  <div className="flex">
                  <div className="tmp">
                  <div className="inner-name">{product.name}</div>
                  <div className="inner-price">
                  {product.price.toLocaleString()}VND
                  </div>
                  </div>
                  <button onClick={()=>{setByProduct({name:product.name,price_by:product.price,brand_id:product.brand_id})}} className="ml-60 mt-7 text-3xl  bg-green-700 hover:bg-green-700 text-white rounded-lg shadow-md transition duration-300"><MdOutlineShoppingCart /></button>
                  <Link to={`/productDetails?id=${product.id}&brand=${product.brand}`} className="ml-4 mt-7 text-2xl"><FaBars /></Link>
                  </div>
              </div> ))
              } 
          </div>
          <div className="inner-two">
              { page > 1&&( 
                <button onClick={()=>handlePage(page-1)} className="nut-left"><FaArrowCircleLeft /></button>)
              }
              {
                [...Array(3)].map((_,idx)=>{
                  const i=page +idx;
                  // alert("gia tri cua page la: "+page+" + gia tri cua idx la: "+idx+" ="+ i );
                    // alert("gia tri cua n la: "+n);
                    // alert("gia tri cua i la: "+i);
                    // alert("gia tri cua soLuonPage la: "+soLuongPage);
                  if(i<=soLuongPage)
                  { 
                    return(
                      <button 
                      key={i}
                      onClick={()=>handlePage(i)}
                      className={`nut ${i===page?'active':''}`}
                      >
                      {i}
                      </button>
                    );
                  }
                
                    return null;
                })}
              {page+2< soLuongPage &&(
              <button onClick={ ()=>handlePage(page+3)} className="nut-right"><FaArrowAltCircleRight /></button>)
              } 
          </div>
          <div className="inner-three flex gap-5">
              {
                categorys.length>0 ?(
                  categorys.map(category=>
                  <Link to={`/product?category= ${category.name}` }className="text-2xl border p-2 bg-green-400" key={category.id}> 
                  {category.name}
                  </Link>         
                )
                ):(<p>loangding...</p>)
              }
          </div>
      </div>
    )
  }

  export default ProductList
