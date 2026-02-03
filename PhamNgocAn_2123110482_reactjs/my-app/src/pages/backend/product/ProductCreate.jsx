  import React, { useEffect, useState } from 'react'
  import { FaArrowLeft, FaSave } from 'react-icons/fa';
  import { Link, useLocation } from 'react-router-dom';

  const ProductCreate = () => { //xử lí edit
    const location=useLocation();
    const queryParams=new URLSearchParams(location.search);
    const id=queryParams.get("id");
    //laybrand
    const[brand,setbrand]=useState([]);
    // const[idEdit,setIdEdit]=useState({id:0});
    const [formData,setFormData]=useState({
      name:'',
      price_by:'',
      brand:'',//luu name brand
      thumbail:null,
      brand_id:'',//luu id brand
    })
    //đoạn code này kiểm tra mảng có phần tử nào không, nếu có thì lấy id và name của phần tử đầu tiên để gán gía trị mặc định

    useEffect(()=>{
       if(id)
      {
        fetch(`http://localhost/api/get-products.php?id=${id}`)
        .then(res=>res.json())
        .then(data=>{
          setFormData({
            name:data.name,
            price_by:data.price,
            brand:data.brand,
            brand_id:data.brand_id,
            thumbail:data.imageUrl
        });
        })
        .catch((err)=>console.log("loi khi tai du lieu san pham",err));
        //xu li brand
      }
      // }
      // else{
      fetch("http://localhost/api/get-brands.php")//tuy duong dan noi dat file
      .then((res)=>res.json())//chuyen du lieu dan json
      .then((data)=>{
        setbrand(data);
        // if(data.length>0)
        // {
        //   setFormData((prev)=>({
        //     ...prev,
        //     brand_id:data[0].id,
        //     brand:data[0].name,
        //   }));
        // }
        
    })
      .catch((err)=>console.error("loi khi fetch id brand",err));
    },[id]);

    const handleChange =(e)=>{
      const{name,value,type,files}=e.target;
      //nếu ô đang tương tác là ô brand_id
      if(name==='brand_id')
      {
        //bien doi tuong
        const selectedBrand = brand.find(brand=>brand.id==value);
        setFormData((prev)=>({
          ...prev,
          brand_id:value,
          brand:selectedBrand? selectedBrand.name:'',
        }));
      }else{
              setFormData((prev)=>({
                ...prev,
                [name]: type ==='file'?files[0]:value,
              }));
            }
    };
    const handleSubmit=(e)=>{
     
      e.preventDefault();
      if(id)
      {
        fetch(`http://localhost/api/update-product.php`,{
          method:'PUT',
          headers:{
            'Content-Type':'application/json',
          },
          body:JSON.stringify({id,...formData})
        })
        .then(res=>res.json())
        .then(data=>{
          if(data.success)
          {
            alert("cap nhat thanh cong");
          }
          else
          {
            alert("cap nhat that bai");
          }
        })
        .catch(err=>console.log("loi khi cap nhat san pham ",err));
      }
      else{
        
      const formToSend= new FormData();
      formToSend.append("name",formData.name);
      formToSend.append("price_by",formData.price_by);
      formToSend.append("brand",formData.brand);
      formToSend.append("thumbnail",formData.thumbnail);
      formToSend.append("brand_id",formData.brand_id);
      fetch("http://localhost/api/product-create.php",{
        method:"POST",
        body: formToSend
      })
      .then((res)=>res.json())
      .then((data)=>{
        if(data.success)
        {
          alert("them san pham thanh cong ");
        }
        else
        {
          alert("loi "+data.message);
        }
      })
      .catch((err)=>console.error("loi gui du lieu",err));
    }
    };
   
    return (
    <>
      <form onSubmit={handleSubmit} className='p-6 bg-gray-100 min-h-screen'>
        <h2 className="text-2xl font-bold mb-6 text-orange-300">{id?"CHỈNH SỬA SẢN PHẨM":"THÊM SẢN PHẨM"}</h2>
        <div className="mb-4 flex justify-end gap-2">
          <button type='submit'className='bg-green-600 hover:bg-red-600 text-white px-6 py-2 rounded-xl'>
          <FaSave className='inline' /> Lưu
          </button>
          <button type='submit' className="bg-green-400 hover:bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2">
           Chỉnh sửa
          </button>
        </div>
        <div className="p-4 border border-[#cccccccc] bg-white rounded-xl">
          <div className="flex gap-6">
            <div className="mb-3">
              <label className='block font-medium mb-1'>Tên sản phẩm</label>
              <input type="text"name='name' onChange={handleChange}value={formData.name} className='p-2 border rounded-xl w-full' />
            </div>
            <div className="grid grid-cols-3 gap-6">     
              <div className="mb-3">
                <div className="block font-medium mb-1">Giá bán </div>
                <input type="number"name="price_by" onChange={handleChange}value={formData.price_by} className='border'/>
              </div>
            </div>
          </div>
          <div className="basis-3/12">
            <div className="mb-3">
              <label className='block font-medium mb-1'>Thương hiệu  </label>
              <select name="brand_id" value={formData.brand_id} onChange={handleChange} className='p-2 border rounded-xl w-full'>
                <option value=''>{formData.brand||"Chọn Thương Hiệu "}</option>
                {
                 brand.map((brandTmp)=>(
                    <option key={brandTmp.id}value={brandTmp.id}> {brandTmp.name}</option>
                  ))
                }
              </select>
            </div>  
            <div className="mb-3">
              <label className='block font-medium mb-1'>Hình ảnh </label>
              <input type="file"name="thumbnail" onChange={handleChange} className='p-2 border rounded-xl w-full' />
            </div>
          </div>  
        </div>
      </form>
    </>
    )
  }

  export default ProductCreate
