import React, { useEffect, useState } from 'react'
import config from '../../../config';
import { CgDetailsMore } from 'react-icons/cg';
import { MdDelete, MdEdit } from 'react-icons/md';
import { Link } from 'react-router';

const slider = () => {
  const [slider, setSlider] = useState([]);
   
   useEffect(()=>{
    fetch("http://localhost/api/get-slider.php")//tuy duong dan noi dat file
    .then((res)=>res.json())//chuyen du lieu sang json
    .then((data)=>setSlider(data))
    .catch((err)=>console.error("loi khi fetch slider:",err));
   },[])
   //ham xoa san pham
   const handleDelete=(id)=>{
    if(window.confirm('ban co chac muon xoa '))
    {
      fetch("http://localhost/api/delete-slider.php",{
        method:'DELETE',
        headers:{
          'Content-Type': 'application/json',
        },
        body:JSON.stringify({id})
      })
      .then(response=>response.json())
      .then(data=>{
        if(data.success){
          alert("xoa  thanh cong");
          setSlider(slider.filter(slider=>slider.id!==id));
        }
        else
        {
          alert("xoa that bai");
        }
      })
      .catch(err=>console.error("loi khi xoa ",err));
    }
   };
;
  return (
  <>
    <div className="p-6">
      <div className="tmp flex relative">
      <h2 className="text-xl font-bold mb-4">Danh sách slider</h2>
      <Link to='/admin/slider/sliderCreate' className="add-btn bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 absolute right-0">Thêm</Link>
      </div>
      <div className="max-h-[300px] overflow-auto"></div>
      <table className="w-full border-collapse border border-gray-200">
        <thead className='sticky top-0'>
          <tr className="bg-gray-400 ">
            <th className="border p-2">Ảnh</th>
          </tr>
        </thead>
        <tbody>
          {
            slider.map((sl)=>(
              <tr key={sl.id}>
                <td className='border p-2 text-center'>
                  <img src={`${config.imageBaseURL}${sl.imageUrl} `} alt=""className='w-16 h-16 object-cover mx-auto' />
                </td>
                <td className='border p-2 text-center'>
                  <Link to={`/admin/sl/create?id=${sl.id}`} className=' text-blue-500 hover:text-blue-700 mr-2 inline-block'><MdEdit className='text-2xl'/> </Link>
                  <button onClick={()=>handleDelete(sl.id)} className='text-red-500 hover:text-red-700'><MdDelete className='text-2xl' /> </button>

                </td>
                <td className='border p-2 text-center text-2xl mx-auto'> <Link to={`/admin/sl/slDetail?id=${sl.id}`}><CgDetailsMore /></Link>  </td>

              </tr>
            ))  
          }
        </tbody>
      </table>
    </div>
  </>
  )
}

export default slider
